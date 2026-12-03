// stores the sample vehicles displayed on the page of the application.
const vehicles = [
    {
        id: 1,
        make: "Chevrolet",
        model: "Equinox",
        year: 2024,
        type: "SUV",
        color: "Silver",
        pricePerWeek: 400,

        images: [
            "/images/vehicles/Equinox/EQ24-1.jpeg",
            "/images/vehicles/Equinox/EQ24-2.jpeg",
            "/images/vehicles/Equinox/EQ24-3.jpeg",
            "/images/vehicles/Equinox/EQ24-4.jpeg",
        ],
    },

    {
        id: 2,
        make: "Infiniti",
        model: "QX50",
        year: 2020,
        type: "SUV",
        color: "White",
        pricePerWeek: 400,

        images: [
            "/images/vehicles/Infiniti-QX50/QX50-1.jpeg",
            "/images/vehicles/Infiniti-QX50/infiniti-QX50-2.jpeg",
            "/images/vehicles/Infiniti-QX50/infiniti-QX50-3.jpeg",
            "/images/vehicles/Infiniti-QX50/infiniti-QX50-4.jpeg",
   ],
    },

    {
        id: 3,
        make: "Chrysler",
        model: "300 SRT",
        year: 2023,
        type: "Sedan",
        color: "Silver",
        pricePerWeek: 500,
        images: [
            "/images/vehicles/Chrysler-300/chrysler-300-v8-2020-1.jpeg",
            "/images/vehicles/Chrysler-300/chrysler-300-v8-2020-2.jpeg",
            "/images/vehicles/Chrysler-300/chrysler-300-v8-2020-3.jpeg",
            "/images/vehicles/Chrysler-300/chrysler-300-v8-2020-4.jpeg",
        ],
    },

    {
        id: 4,
        make: "Nissan",
        model: "Versa",
        year: 2021,
        type: "Sedan",
        color: "White",
        pricePerWeek: 350,

        images: [
            "/images/vehicles/Nissan-Versa/N1.jpeg",
            "/images/vehicles/Nissan-Versa/N2.jpeg",
            "/images/vehicles/Nissan-Versa/N3.jpeg",
            "/images/vehicles/Nissan-Versa/N4.jpeg",
   ],
    },


]

// Makes the vehicle data available to other files in the application.
export default vehicles;