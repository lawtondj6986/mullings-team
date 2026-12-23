/**
 * Community profiles. Market figures are refreshed by editing this file.
 *
 * Sources
 * - population: U.S. Census Bureau, 2020 Decennial Census
 * - sfMedian / condoMedian / daysOnMarket / sfSales: Massachusetts Association of
 *   Realtors town reports, year-to-date through November 2026
 * - pricePerSqft / income: Homes.com local guides, retrieved December 2026
 *   (null where the source publishes no figure)
 */
export type Community = {
  id: string;
  name: string;
  county: string;
  incorporated: string;
  history: string;
  population: number;
  income: number | null;
  sfMedian: number;
  condoMedian: number;
  daysOnMarket: number;
  sfSales: number;
  pricePerSqft: number | null;
  highways: string;
  transit: string;
  schools: string;
};

export const marketAsOf = "year-to-date through November 2026";

/** Used by the estimator where a town has no published price per square foot. */
export const regionalPricePerSqft = 350;

export const communities: Community[] = [
  {
    id: "brockton",
    name: "Brockton",
    county: "Plymouth County",
    incorporated: "Town 1821 · City 1881",
    history:
      "Once part of Bridgewater, Brockton was incorporated as North Bridgewater in 1821 and took its present name in 1874. It grew into one of the nation's great shoe-manufacturing centers, and earned the name City of Champions as the home of boxers Rocky Marciano and Marvin Hagler.",
    population: 105643,
    income: 71348,
    sfMedian: 515000,
    condoMedian: 268500,
    daysOnMarket: 38,
    sfSales: 442,
    pricePerSqft: 338,
    highways: "Route 24 along the west side, with Routes 27, 28, 37, and 123 through the city. I-93/Route 128 lies a short drive north on Route 24; I-495 to the south.",
    transit: "MBTA Commuter Rail to Boston's South Station from three stations (Montello, Brockton, Campello), plus Brockton Area Transit buses.",
    schools: "Brockton Public Schools, including Brockton High School, one of the largest high schools in Massachusetts.",
  },
  {
    id: "easton",
    name: "Easton",
    county: "Bristol County",
    incorporated: "1725",
    history:
      "Incorporated in 1725, Easton was shaped by the Ames family, whose shovel works made North Easton an industrial name in the nineteenth century. Their legacy includes a remarkable group of buildings by architect H. H. Richardson. Easton is also home to Stonehill College.",
    population: 25058,
    income: 116973,
    sfMedian: 765000,
    condoMedian: 395000,
    daysOnMarket: 53,
    sfSales: 151,
    pricePerSqft: 347,
    highways: "Routes 138, 123, and 106, with Route 24 just east of town and I-495 to the south.",
    transit: "No rail station in town; commuter rail is close by in Stoughton, Brockton, and Mansfield.",
    schools: "Easton Public Schools, including Oliver Ames High School.",
  },
  {
    id: "stoughton",
    name: "Stoughton",
    county: "Norfolk County",
    incorporated: "1726",
    history:
      "Incorporated in 1726 and named for William Stoughton, the town has a long manufacturing history and a notable musical one: the Old Stoughton Musical Society, founded in 1786, is regarded as the oldest choral society in the United States.",
    population: 29281,
    income: 98769,
    sfMedian: 660000,
    condoMedian: 402500,
    daysOnMarket: 31,
    sfSales: 159,
    pricePerSqft: 347,
    highways: "Route 24 on the east side, with Routes 138, 27, and 139 through town. I-93/Route 128 is minutes north.",
    transit: "MBTA Commuter Rail to South Station from Stoughton station.",
    schools: "Stoughton Public Schools, including Stoughton High School.",
  },
  {
    id: "avon",
    name: "Avon",
    county: "Norfolk County",
    incorporated: "1888",
    history:
      "Formerly known as East Stoughton, Avon became its own town in 1888. It is one of the smallest communities in the area by population, with a substantial industrial and commercial base along Route 24.",
    population: 4777,
    income: 130510,
    sfMedian: 580000,
    condoMedian: 422500,
    daysOnMarket: 46,
    sfSales: 23,
    pricePerSqft: 379,
    highways: "Direct access to Route 24, with Route 28 running through the center of town.",
    transit: "Brockton Area Transit bus service; commuter rail nearby in Brockton and at Holbrook/Randolph.",
    schools: "Avon Public Schools, including Avon Middle-High School.",
  },
  {
    id: "abington",
    name: "Abington",
    county: "Plymouth County",
    incorporated: "1712",
    history:
      "Incorporated in 1712, Abington became a center of boot and shoe manufacturing in the nineteenth century. Its Island Grove Park was a well-known gathering place for the abolitionist movement.",
    population: 17062,
    income: 124407,
    sfMedian: 645000,
    condoMedian: 417500,
    daysOnMarket: 40,
    sfSales: 102,
    pricePerSqft: 354,
    highways: "Routes 18, 123, 139, and 58, with Route 3 reached via Route 18.",
    transit: "MBTA Commuter Rail to South Station from Abington station.",
    schools: "Abington Public Schools, including Abington High School.",
  },
  {
    id: "whitman",
    name: "Whitman",
    county: "Plymouth County",
    incorporated: "1875",
    history:
      "Set off from Abington and incorporated as South Abington in 1875, the town was renamed Whitman in 1886. It is known as the birthplace of the Toll House chocolate chip cookie, created at the Toll House Inn in the 1930s.",
    population: 15121,
    income: 98449,
    sfMedian: 571975,
    condoMedian: 455000,
    daysOnMarket: 38,
    sfSales: 77,
    pricePerSqft: 342,
    highways: "Routes 18, 27, and 14.",
    transit: "MBTA Commuter Rail to South Station from Whitman station.",
    schools: "Whitman-Hanson Regional School District, including Whitman-Hanson Regional High School.",
  },
  {
    id: "holbrook",
    name: "Holbrook",
    county: "Norfolk County",
    incorporated: "1872",
    history:
      "Originally the eastern part of Randolph, Holbrook was incorporated in 1872 and named for Elisha N. Holbrook, a benefactor of the new town. Like its neighbors, it grew with the boot and shoe trade.",
    population: 11405,
    income: 93186,
    sfMedian: 560000,
    condoMedian: 489900,
    daysOnMarket: 33,
    sfSales: 91,
    pricePerSqft: 387,
    highways: "Routes 37 and 139, close to Route 24 and I-93.",
    transit: "MBTA Commuter Rail to South Station from Holbrook/Randolph station.",
    schools: "Holbrook Public Schools, including Holbrook Middle-High School.",
  },
  {
    id: "randolph",
    name: "Randolph",
    county: "Norfolk County",
    incorporated: "1793",
    history:
      "Set off from Braintree and incorporated in 1793, Randolph was named for Peyton Randolph, first president of the Continental Congress. A former shoe-making town, it is today one of the most diverse communities in Massachusetts.",
    population: 34984,
    income: null,
    sfMedian: 605500,
    condoMedian: 457500,
    daysOnMarket: 42,
    sfSales: 164,
    pricePerSqft: null,
    highways: "I-93/Route 128 on the northern edge and Route 24 to the west, with Routes 28 and 139 through town.",
    transit: "MBTA Commuter Rail from Holbrook/Randolph station, plus MBTA bus service.",
    schools: "Randolph Public Schools, including Randolph High School.",
  },
  {
    id: "west-bridgewater",
    name: "West Bridgewater",
    county: "Plymouth County",
    incorporated: "1822",
    history:
      "West Bridgewater was the original center of Old Bridgewater, settled in the 1650s, and became a separate town in 1822. It retains a small-town character alongside a busy commercial corridor.",
    population: 7707,
    income: 115975,
    sfMedian: 650000,
    condoMedian: 795288,
    daysOnMarket: 58,
    sfSales: 41,
    pricePerSqft: 331,
    highways: "Route 24 at Route 106, with Route 28 running north to south.",
    transit: "No rail station in town; commuter rail nearby in Brockton and Bridgewater.",
    schools: "West Bridgewater Public Schools, including West Bridgewater Middle-Senior High School.",
  },
  {
    id: "east-bridgewater",
    name: "East Bridgewater",
    county: "Plymouth County",
    incorporated: "1823",
    history:
      "Part of Old Bridgewater until its incorporation in 1823, East Bridgewater was an early center of iron working and manufacturing in the region.",
    population: 14440,
    income: 115300,
    sfMedian: 600000,
    condoMedian: 383000,
    daysOnMarket: 39,
    sfSales: 87,
    pricePerSqft: 347,
    highways: "Routes 18 and 106.",
    transit: "No rail station in town; commuter rail nearby in Whitman and Bridgewater.",
    schools: "East Bridgewater Public Schools, including East Bridgewater Jr./Sr. High School.",
  },
  {
    id: "bridgewater",
    name: "Bridgewater",
    county: "Plymouth County",
    incorporated: "1656",
    history:
      "Incorporated in 1656, Bridgewater is the parent of the surrounding Bridgewaters and of Brockton. Long known for its iron works, it is home to Bridgewater State University, founded in 1840.",
    population: 28633,
    income: 110491,
    sfMedian: 650000,
    condoMedian: 317750,
    daysOnMarket: 35,
    sfSales: 167,
    pricePerSqft: 323,
    highways: "Route 24 and I-495, with Routes 18, 28, and 104 through town.",
    transit: "MBTA Commuter Rail to South Station from Bridgewater station.",
    schools: "Bridgewater-Raynham Regional School District, including Bridgewater-Raynham Regional High School.",
  },
  {
    id: "raynham",
    name: "Raynham",
    county: "Bristol County",
    incorporated: "1731",
    history:
      "Set off from Taunton and incorporated in 1731, Raynham was the site of one of the earliest iron works in the American colonies, established in the 1650s.",
    population: 15142,
    income: null,
    sfMedian: 641000,
    condoMedian: 623134,
    daysOnMarket: 47,
    sfSales: 93,
    pricePerSqft: 320,
    highways: "Route 24 and I-495, with U.S. Route 44 and Route 138.",
    transit: "No rail station in town; commuter rail nearby in East Taunton and Bridgewater.",
    schools: "Bridgewater-Raynham Regional School District, including Bridgewater-Raynham Regional High School.",
  },
];
