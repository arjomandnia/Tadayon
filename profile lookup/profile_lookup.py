profiles = [
    {
        "firstName": "John",
        "lastName": "Doe",
        "age": 25,
        "number": "09123456789",
        "likes": ["coding", "gaming", "reading"]
    },
    {
        "firstName": "Jane",
        "lastName": "Smith",
        "age": 30,
        "number": "09987654321",
        "likes": ["painting", "hiking", "traveling"]
    },
    {
        "firstName": "Emily",
        "lastName": "Jones",
        "age": 22,
        "number": "09112233445",
        "likes": ["painting", "hiking"]
    },
    {
        "firstName": "Michael",
        "lastName": "Brown",
        "age": 35,
        "number": "09556677889",
        "likes": ["coding", "traveling", "painting"]
    }
]


def search_profile(first_name, last_name):
    for i in range(len(profiles)):
        if profiles[i]["firstName"] == first_name and profiles[i]["lastName"] == last_name:
            return i
    return None


def lookup_profile(first_name, last_name, find_property):
    search_index = search_profile(first_name, last_name)
    if search_index is not None:
        profile_data = profiles[search_index]
        if find_property in profile_data:
            return profile_data[find_property]
        else:
            return "No such " + find_property
    else:
        return "No such profile"


def update_profile(first_name, last_name, find_property, new_value):
    profile_index = search_profile(first_name, last_name)
    if profile_index is not None:
        profiles[profile_index][find_property] = new_value


def delete_profile(first_name, last_name):
    profile_index = search_profile(first_name, last_name)
    if profile_index is not None:
        profiles.pop(profile_index)


# update_profile("Emily", "Jones", "number", "091122999999")

# def insert_profile(first_name, last_name, age, number, likes):
#     profiles.append({
#         "firstName": first_name,
#         "lastName": last_name,
#         "age": age,
#         "number": number,
#         "likes": likes
#     })

# insert_profile("Alice", "Williams", 28, "09334455667", ["dancing", "singing"])

data = lookup_profile("Emily", "Jones", "number")
print(data)
