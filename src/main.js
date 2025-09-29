import './style.css';
import "leaflet/dist/leaflet.css";
import L from 'leaflet';
import {zoom} from "leaflet/src/control/Control.Zoom.js";
var map = new L.map('map').setView([51.505,-0.09], 13,);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);