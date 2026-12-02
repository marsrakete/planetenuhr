window.PLANETENUHR_LAGRANGE_MODEL = (() => {
  'use strict';
  /** Creates the DOM-free schematic Sun-Earth Lagrange geometry.
   * @param {object} options Explicit sunLongitude(Date) and polarPoint(center, radius, fraction) providers.
   * @returns {object} Model or render operations; starts no timers or listeners.
   */
  function create(options){
    const sunLongitude = options.sunLongitude;
    const polarPoint = options.polarPoint;

    /** Calculates the existing rotating Sun-Earth schematic; L1/L2 offsets remain exaggerated for readability.
     * @param {Date} date Explicit observation instant.
     * @returns {object} Fixed plot geometry, Earth phase and five schematic point positions.
     */
    function calculateScene(date){
      const size = 420;
      const center = size / 2;
      const orbitRadius = 128;
      // Increasing ecliptic longitude runs counterclockwise in a view from the north.
      // The shared SVG helper measures its fractions clockwise.
      const earthFraction = (1.5 - sunLongitude(date) / 360) % 1;
      const sixthTurn = 1 / 6;
      const earthPoint = polarPoint(center, orbitRadius, earthFraction);
      const l4Point = polarPoint(center, orbitRadius, earthFraction - sixthTurn);
      const l5Point = polarPoint(center, orbitRadius, earthFraction + sixthTurn);
      const angleRadius = 54;
      const angleArc = {
        radius:angleRadius,
        start:polarPoint(center, angleRadius, earthFraction),
        end:polarPoint(center, angleRadius, earthFraction - sixthTurn),
        label:polarPoint(center, angleRadius + 14, earthFraction - sixthTurn / 2)
      };
      const orbitArrow = {
        radius:orbitRadius,
        start:polarPoint(center, orbitRadius, earthFraction - sixthTurn * 3 / 8),
        end:polarPoint(center, orbitRadius, earthFraction - sixthTurn * 3 / 4)
      };
      const trojanGroup = polarPoint(center, orbitRadius + 19, earthFraction - sixthTurn);
      const l4Label = polarPoint(center, orbitRadius - 16, earthFraction - sixthTurn);
      const directionX = (earthPoint.x - center) / orbitRadius;
      const directionY = (earthPoint.y - center) / orbitRadius;
      const lagrangeOffset = 18;
      const l1Point = {
        x: earthPoint.x - directionX * lagrangeOffset,
        y: earthPoint.y - directionY * lagrangeOffset
      };
      const l2Point = {
        x: earthPoint.x + directionX * lagrangeOffset,
        y: earthPoint.y + directionY * lagrangeOffset
      };
      const l3Point = {
        x: center - directionX * orbitRadius,
        y: center - directionY * orbitRadius
      };
      return {size,center,orbitRadius,earthFraction,earthPoint,l1Point,l2Point,l3Point,l4Point,l5Point,
        directionX,directionY,angleArc,orbitArrow,trojanGroup,l4Label};
    }

    return {calculateScene};
  }
  return {create};
})();
