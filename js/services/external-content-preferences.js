window.PLANETENUHR_EXTERNAL_CONTENT_PREFERENCES = (() => {
  'use strict';

  const storeName = 'external-content';

  /** Resolves a stored choice using the current notice and a 12-month UTC anniversary.
   * @param {object|undefined} stored IndexedDB record.
   * @param {number} version Current notice version.
   * @returns {{status:string,expiresAt?:number}} Choice state and the deadline of an active grant.
   */
  function resolveChoice(stored, version){
    if (stored?.allowed === false) return {status:'denied'};
    if (stored?.allowed !== true || stored.version !== version) return {status:'unset'};
    if (typeof stored.updatedAt !== 'string') return {status:'expired'};
    const grantedAt = Date.parse(stored.updatedAt);
    if (!Number.isFinite(grantedAt) || grantedAt > Date.now()) return {status:'expired'};
    const expiry = new Date(grantedAt);
    const month = expiry.getUTCMonth();
    expiry.setUTCFullYear(expiry.getUTCFullYear() + 1);
    if (expiry.getUTCMonth() !== month) expiry.setUTCDate(0); // February 29 becomes February 28.
    const expiresAt = expiry.getTime();
    if (expiresAt <= Date.now()) return {status:'expired'};
    return {status:'granted',expiresAt};
  }

  /** Creates persistent storage for the independent choices about external content.
   * @param {Window} browser Browser providing the IndexedDB factory.
   * @returns {object} Methods to read and write one provider's versioned preference.
   */
  function create(browser){
    let connection;

    /** Opens the browser database and initializes its object store on first use.
     * No parameters. @returns {Promise<IDBDatabase>}
     */
    function open(){
      if (!connection) {
        connection = new Promise((resolve, reject) => {
          const request = browser.indexedDB.open('planetenuhr-preferences', 1);
          request.onupgradeneeded = () => request.result.createObjectStore(storeName);
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => reject(request.error);
          request.onblocked = () => reject(new Error('Preferences database is blocked'));
        }).catch(error => {
          connection = null;
          throw error;
        });
      }
      return connection;
    }

    /** Reads one provider's stored choice and checks its validity.
     * @param {string} key Provider key. @param {number} version Current notice version.
     * @returns {Promise<{status:string,expiresAt?:number}>} Current choice state.
     */
    async function readChoice(key, version){
      const db = await open();
      return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, 'readonly');
        const request = transaction.objectStore(storeName).get(key);
        transaction.oncomplete = () => resolve(resolveChoice(request.result, version));
        transaction.onabort = () => reject(transaction.error);
      });
    }

    /** Checks whether the provider has a current grant.
     * @param {string} key Provider key. @param {number} version Current notice version.
     * @returns {Promise<boolean>} Whether external requests are permitted.
     */
    async function read(key, version){
      const choice = await readChoice(key, version);
      return choice.status === 'granted';
    }

    /** Saves an explicit grant or revocation and resolves after the transaction commits.
     * @param {string} key Provider key. @param {number} version Notice version.
     * @param {boolean} allowed Current user choice.
     * @returns {Promise<{status:string,expiresAt?:number}>} Effective choice after commit.
     */
    async function write(key, version, allowed){
      const db = await open();
      return new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, 'readwrite');
        const stored = {allowed,version,updatedAt:new Date().toISOString()};
        transaction.objectStore(storeName).put(stored, key);
        transaction.oncomplete = () => resolve(resolveChoice(stored, version));
        transaction.onabort = () => reject(transaction.error);
      });
    }

    return {read,readChoice,write};
  }

  return {create};
})();
