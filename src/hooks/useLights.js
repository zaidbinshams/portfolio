import { useEffect, useState } from "react";

const STORAGE_KEY = "lights";
const root = document.documentElement;

function getSavedChoice() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // storage can be blocked, for example in some private windows
  }
}

function saveChoice(choice) {
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // the switch still works, it just won't be remembered
  }
}

// Light and dark mode. The script in index.html sets the first value before the
// page is drawn: the visitor's saved choice, or else their device's setting.
export function useLights() {
  const [lightsOn, setLightsOn] = useState(() => root.dataset.lights !== "off");

  useEffect(() => {
    root.dataset.lights = lightsOn ? "on" : "off";
  }, [lightsOn]);

  // Follow the device while the visitor hasn't chosen for themselves.
  useEffect(() => {
    const darkDevice = window.matchMedia("(prefers-color-scheme: dark)");

    const followDevice = (event) => {
      if (!getSavedChoice()) setLightsOn(!event.matches);
    };

    darkDevice.addEventListener("change", followDevice);
    return () => darkDevice.removeEventListener("change", followDevice);
  }, []);

  const toggleLights = () => {
    const next = !lightsOn;
    setLightsOn(next);
    saveChoice(next ? "on" : "off");
  };

  return { lightsOn, toggleLights };
}
