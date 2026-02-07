const { test, expect } = require('@playwright/test');
test('API Automation', async ({ request }) => {
    const apiHeaders = {
        'Content-Type': 'application/json',
        'x-api-key': 'pro_9fa05d11e215ff94845e1b899625df9ed9bd8cbfe17e3c135940d4d2408fc412'
    };

    //Create a user
    console.log("Creating User with name: Dharineesh");
    const createResponse = await request.post('https://reqres.in/api/collections/users/records',
        {
            headers: apiHeaders,
            data: {
                data: {
                    name: "Dharineesh"
                }
            }
        }
    );

    //validate the response http status code.
    expect(createResponse.status()).toBe(201);
    console.log("User Creation Response Status:", createResponse.status());
    console.log("User created successfully");

    //Fetch and store userId.
    const createdUser = await createResponse.json();
    const userId = createdUser.data.id ;
    console.log("User created with Id:", userId);

    //Get the created user details
    console.log("Fetching user by userId");
    const getResponse = await request.get(`https://reqres.in/api/collections/users/records/${userId}`,
        { headers: apiHeaders }
    );

    //validate the created user details
    expect(getResponse.status()).toBe(200);
    console.log("User fetch Response Status", getResponse.status());
    const fetchedUser = await getResponse.json();
    const fetchedName = fetchedUser.data.data.name;
    console.log("Fetched User Name:", fetchedName);
    expect(fetchedUser.data.id).toBe(userId);
    expect(fetchedName).toBe("Dharineesh");
    console.log("Created user details have been fetched successfully")

    //Update user's name
    console.log("Updating User Name to: Dharineesh Sivakumar");
    const updateResponse = await request.put(`https://reqres.in/api/collections/users/records/${userId}`,
        {
            headers: apiHeaders,
            data: {
                data: {
                    name: "Dharineesh Sivakumar"
                }
            }
        }
    );

    //validate the updated user's name
    expect(updateResponse.status()).toBe(200);
    console.log("User Update Response Status:", updateResponse.status());
    const updatedUser = await updateResponse.json();
    const updatedName = updatedUser.data.data.name;
    console.log("Updated User Name:", updatedName);
    expect(updatedName).toBe("Dharineesh Sivakumar");
    console.log("User's name has been updated successfully");
});
