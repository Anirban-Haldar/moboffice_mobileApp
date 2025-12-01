export default class LocationModel {
  latitude: number;
  longitude: number;

  constructor(latitude: number = 0, longitude: number = 0) {
    this.latitude = latitude;
    this.longitude = longitude;
  }
}
