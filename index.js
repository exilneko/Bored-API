import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
  try {
    const response = await axios.get("https://bored-api.appbrewery.com/random"); // Calls the API to get a random activiy. Await pauses the code until the API responds. Then Stored in response.
    const result = response.data; // Extracts the JSON data from the response.
    console.log(result) // prints the API result.
    res.render("index.ejs", { data: result, error: null }); //renders the ejs template. Passes two variables to the EJS template. data and error
  } catch (error) {
    console.error("Failed to make request:", error.message);
    res.render("index.ejs", { data: null,
      error: error.message,
    });
  }
});

app.post("/", async (req, res) => {
  console.log(req.body);
  const { type, participants} = req.body; // Destructures type and participants from the form.

  try { 
    const response = await axios.get("https://bored-api.appbrewery.com/filter", {
      params: {
        type: type,
        participants: participants
      },
  }); // Calls the API's filter endpoint. params send query parameters like ?type=education&paraticipants=2
  const activities = response.data; // Stores  the list of activities in a variable.

  if (activities.length === 0 ) {
    return res.render("index.ejs", {
      error: "No activities that match your criteria",
    });
  } // Checks if the API returned no results. If empty, it stops here (return) and shows an error message in the temmplate.
  const randomActivity =
      activities[Math.floor(Math.random() * activities.length)]; // Picks one random activity from the list using Math.random().

    res.render("index.ejs", {
      data: randomActivity, error: null
    }); // send the random activity to the template (data) and clears errors.
  } catch (error) {
    console.error("API error:", error.message);

    res.render("index.ejs", { data: null,
      error: "No activities that match your criteria.",
    }); // Handles any errors (like 404 or network issues). Passes an error message to the template so the user sees it.
  }

  
});

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
