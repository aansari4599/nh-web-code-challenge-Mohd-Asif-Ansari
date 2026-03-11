export function getDistanceInMilesUsingRandom(
  address1: string,
  address2: string,
): number {
  console.log(address1, address2);
  return Math.floor(Math.random() * 100) + 1;
}
