const { profile } = require("console");

const profiles = [
    {
        firstName: "John",
        lastName: "Doe",
        age: 25,
        number: "09123456789",
        likes: ["coding", "gaming", "reading"]
    },
    {
        firstName: "Jane",
        lastName: "Smith",
        age: 30,
        number: "09987654321",
        likes: ["painting", "hiking", "traveling"]
    },
    {
        firstName: "Emily",
        lastName: "Jones",
        age: 22,
        number: "09112233445",
        likes: ["painting", "hiking"] 
    },
    {
        firstName: "Michael",
        lastName: "Brown",
        age: 35,
        number: "09556677889",
        likes: ["coding", "traveling", "painting"]
    }
];

// profiles.forEach((profile, index) => {
//     console.log(`\nProfile ${index + 1}:`);
//     console.log(`  Name: ${profile.firstName} ${profile.lastName}`);
//     console.log(`  Age: ${profile.age}`);
//     console.log(`  Number: ${profile.number}`);
//     console.log(`  Likes: ${profile.likes.length > 0 ? profile.likes.join(', ') : 'None listed'}`);
// });

// console.log("\n" + "=".repeat(50));

// // Access individual profile
// console.log(`\nFirst profile name: ${profiles[0].firstName} ${profiles[0].lastName}`);

// // Search for a profile by name
// function findProfileByName(firstName) {
//     for (const profile of profiles) {
//         if (profile.firstName === firstName) {
//             return profile;
//         }
//     }
//     return null;
// }

// // Example search
// const john = findProfileByName("John");
// if (john) {
//     console.log(`\nFound profile: ${john.firstName} likes ${john.likes.join(', ')}`);
// }

// // Filter profiles by age
// function filterByAge(minAge) {
//     return profiles.filter(p => p.age >= minAge);
// }

// const adultsOver25 = filterByAge(25);
// console.log(`\nProfiles with age >= 25: ${adultsOver25.length} found`);
// adultsOver25.forEach(profile => {
//     console.log(`  - ${profile.firstName} ${profile.lastName} (${profile.age} years old)`);
// });

function searchProfile(firstName, lastName) 
{
for (let i = 0; i < profiles.length; i++) 
    {
    if (
        profiles[i].firstName === firstName && 
        profiles[i].lastName === lastName
        ) 
        {
        return i;
        }
    }
}

function lookupProfile(firstName, lastName, findProperty) 
{
const searchIndex = searchProfile(firstName, lastName);
const profileData = profiles[searchIndex];
    if (profileData)
    {    
        if (profileData[findProperty])
        {
        return profileData[findProperty];
        } 
        else 
        {
        return "No such " + findProperty;
        }
    } 
    else 
    {
    return "No such profile";
    }
}

function lookupProfileResult(firstName, lastName, findProperty) 
{
const searchIndex = searchProfile(firstName, lastName);
const profileData = profiles[searchIndex];
    if (profileData)
    { result = "";   
        if (profileData[findProperty])
        {
        result = profileData[findProperty];
        } 
        else 
        {
        result = "No such " + findProperty;
        }
        return result;
    } 
    else 
    {
    return "No such profile";
    }
}

function lookupProfileCompact(firstName, lastName, findProperty) 
{
const searchIndex = searchProfile(firstName, lastName);
const profileData = profiles[searchIndex];
    if (profileData)
    {    
    return (profileData[findProperty]) ? profileData[findProperty] : "No such " + findProperty;
    }
else 
return "No such profile";
}

function updateProfile(firstName, lastName, findProperty, newValue) 
{   
const profileIndex = searchProfile(firstName, lastName);
profiles[profileIndex][findProperty] = newValue;
}

function deleteProftle( firstName, lastName) 
{
const profilelndex = searchProfile(firstName, lastName)
profiles.splice(profilelndex, 1)
}

// updateProfile("Emily", "Jones", "number", "091122999999");

// function insertProfile(firstName, lastName, age, number, likes) 
// {
//     profiles.push
//     ({
//         firstName: firstName,
//         lastName: lastName,
//         age: age,
//         number: number,
//         likes: likes
//     });
// }

// insertProfile("Alice", "Williams", 28, "09334455667", ["dancing", "singing"]);

var data  = lookupProfile("Emily", "Jones", "number");
console.log(data);