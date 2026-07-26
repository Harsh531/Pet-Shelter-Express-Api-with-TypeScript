
export type Pet = {
    id : number,
    name: string,
    species: string,
    adopted: boolean,
    age: number,
    breed : string,
    intakeData : Date,
    adoptionDate?: Date,
    medicalRecords: {
        vaccinations : string[],
        weightKg : number,
        microchipId : null | string,
    },
    photo : string
}
export const pets: Pet[] = [
    {
        id: 1,
        name: "Rubik",
        species: "Cat",
        adopted: true,
        age: 5,
        breed: "Siamese",
        intakeData: new Date("2024-01-10"),
        medicalRecords: {
            vaccinations: ["Rabies", "FVRCP"],
            weightKg: 4.8,
            microchipId: null
        },
        photo: "https://example.com/images/rubik.jpg"
    },
    {
        id: 2,
        name: "Pickle",
        species: "Dog",
        adopted: false,
        age: 2,
        breed: "Labrador",
        intakeData: new Date("2025-03-15"),
        medicalRecords: {
            vaccinations: ["Distemper", "Parvovirus"],
            weightKg: 12.3,
            microchipId: null
        },
        photo: "https://example.com/images/pickle.jpg"
    },
    {
        id: 3,
        name: "Milo",
        species: "Cat",
        adopted: false,
        age: 3,
        breed: "British Shorthair",
        intakeData: new Date("2024-08-02"),
        adoptionDate: new Date("2024-09-10"),
        medicalRecords: {
            vaccinations: ["Rabies", "FVRCP", "Leukemia"],
            weightKg: 5.2,
            microchipId: "MC-1003"
        },
        photo: "https://example.com/images/milo.jpg"
    }
]