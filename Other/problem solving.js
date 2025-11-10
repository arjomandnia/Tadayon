const profiles = [
    {
        firstName: "ahmad",
        lastName: "gor",
        age: 55,
        likes: ["sports", "movie"]
    },
    {
        firstName: "ali",
        lastName: "jalali",
        age: 42,
        likes: ["gym", "football"]
    },
    {
        firstName: "hassan",
        lastName: "ahmadi",
        age: 30,
        likes: ["reading", "coding"]
    }
];

function searchProfile(firstName, lastName) 
{
for (i = 0; i < profiles.length; i++) 
    {
    if (profiles[i].firstName === firstName && profiles[i].lastName === lastName) 
        {
        return profiles[i];
        }
    }
        return "no such profile"
}

var data = searchProfile("hassan", "ahmadi");
console.log(data);
