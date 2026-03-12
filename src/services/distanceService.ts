import type { Coordinates } from "../types";

export function getDistanceInMilesUsingRandom(
  address1: string,
  address2: string,
): number {
  console.log(address1, address2);
  return Math.floor(Math.random() * 100) + 1;
}

export function getDistanceHaversine(
  address1: Coordinates,
  address2: Coordinates,
): number {
  const R = 3958.8;
  const degToRadians = (degree: number) => degree * (Math.PI / 180);
  const LatInRad = degToRadians(address2.lat - address1.lat);
  const LngInRad = degToRadians(address2.lng - address1.lng);

  const a =
    Math.sin(LatInRad / 2) * Math.sin(LatInRad / 2) +
    Math.cos(degToRadians(address1.lat)) *
      Math.cos(degToRadians(address2.lat)) *
      Math.sin(LngInRad / 2) *
      Math.sin(LngInRad / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  const distance = R * c;

  return Number(distance.toFixed(2));
}
