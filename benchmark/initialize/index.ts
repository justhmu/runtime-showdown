import caffeinate from "./caffeinate";
import resetData from "./resetData";
import setMaxOpenFiles from "./setMaxOpenFiles";
import waitUntilReady from "./waitUntilReady";

export default async function initialize() {
  caffeinate();
  console.log("Caffeinated.");

  console.log(`Max open files set to ${await setMaxOpenFiles()}.`);

  await resetData();
  console.log("Data reset.");

  await waitUntilReady();
  console.log("App is ready.");
}
