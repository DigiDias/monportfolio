const RAYON_TERRE_KM = 6371;

function degVersRad(degres) {
  return degres * (Math.PI / 180);
}

// Distance à vol d'oiseau. Les coordonnées sont [longitude, latitude].
export function distanceKm(coordDepart, coordArrivee) {
  const [lon1, lat1] = coordDepart;
  const [lon2, lat2] = coordArrivee;

  const dLat = degVersRad(lat2 - lat1);
  const dLon = degVersRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(degVersRad(lat1)) *
      Math.cos(degVersRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return (RAYON_TERRE_KM * c).toFixed(2);
}
