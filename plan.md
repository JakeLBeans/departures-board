1. DONE - Get the clock working with LIVE time. (short fun and quick to tick off)
2. DONE - Load/ Read the data
3. DONE - Group it into clearer / more organised data that I can understand i.e. each train. Perhaps build a trains array of objects (trains) for each train coming. Only insert the required data into each one (required data listed below)
4. DONE - Create a function to pull the 2 next trains information.
5. DONE- Update the DOM with the current trains details etc.
6. DONE - Update the DOM with the 2nd departures trains details below the current train.
7. Create a default state for if there is no trains or if the data pull fails. (i.e. No trains scheduled for departure. or Unable to fetch train schedule.)
8. DONE - Set up an interval to refresh / check the data every 30 seconds?


## Once we have access to the live data API
1. Store the secret key in .env file and create a small server script to make the API request and pass the train info to the front end
2. Make succesful requests to the api
3. Request the desired data
4. Double check the scripts I'd set up all still work as expected with the new data source

### Required Details for Train Object:
- Train scheduled departure time (we'll need to check the std and etd for text or times and build the object around that)
- Train destination
- Train status (early. on time, late by X minutes, delayed, cancelled)
- (depending on live data accessable) Show the 'calling at:' train stations.

### Test (how i know its working)
- console log trains array
- console log the two trains the function returns to be displayed and make sure they're the correct trains
- Check all the information is displayed in the correct sections for the current departure and matches the sample file to prove its working