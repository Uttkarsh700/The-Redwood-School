export const cities = {
  fairbanks: {label:"Fairbanks", country:"United States", zone:"America/Anchorage", lat:64.2008, lng:-149.4937},
  losAngeles: {label:"Los Angeles", country:"United States", zone:"America/Los_Angeles", lat:34.0522, lng:-118.2437},
  brasilia: {label:"Brasília", country:"Brazil", zone:"America/Sao_Paulo", lat:-15.7975, lng:-47.8919},
  lisbon: {label:"Lisbon", country:"Portugal", zone:"Europe/Lisbon", lat:38.7223, lng:-9.1393},
  london: {label:"London", country:"United Kingdom", zone:"Europe/London", lat:51.5074, lng:-0.1278},
  delhi: {label:"New Delhi", country:"India", zone:"Asia/Kolkata", lat:28.6139, lng:77.209},
  vladivostok: {label:"Vladivostok", country:"Russia", zone:"Asia/Vladivostok", lat:43.1332, lng:131.9113},
  nairobi: {label:"Nairobi", country:"Kenya", zone:"Africa/Nairobi", lat:-1.2921, lng:36.8219},
};
export const routes = [
  {start:cities.fairbanks, end:cities.losAngeles}, {start:cities.fairbanks, end:cities.brasilia},
  {start:cities.brasilia, end:cities.lisbon}, {start:cities.london, end:cities.delhi},
  {start:cities.delhi, end:cities.vladivostok}, {start:cities.delhi, end:cities.nairobi},
];
export const mapRegion = {lat:{min:-56,max:75}, lng:{min:-180,max:180}};
