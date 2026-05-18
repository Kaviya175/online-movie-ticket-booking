import dotenv from "dotenv";
import { connectDb } from "./config/db.js";
import { Booking } from "./models/Booking.js";
import { Movie } from "./models/Movie.js";
import { Show } from "./models/Show.js";
import { Theatre } from "./models/Theatre.js";
import { User } from "./models/User.js";

dotenv.config();

await connectDb();

await Promise.all([
  Booking.deleteMany({}),
  Show.deleteMany({}),
  Theatre.deleteMany({}),
  Movie.deleteMany({}),
  User.deleteMany({})
]);

const [admin, user] = await User.create([
  { name: "Admin User", email: "admin@example.com", password: "Admin@123", role: "admin" },
  { name: "Demo User", email: "user@example.com", password: "User@123", role: "user" }
]);

const movies = await Movie.create([
  {
    title: "Skyline Chase",
    description: "A fast-paced action thriller across a futuristic city.",
    genre: "Action",
    language: "English",
    durationMinutes: 128,
    releaseDate: new Date("2026-04-10"),
    posterUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80",
    rating: 8.2
  },
  {
    title: "Midnight Melody",
    description: "A heartfelt musical drama about ambition, friendship, and second chances.",
    genre: "Drama",
    language: "Hindi",
    durationMinutes: 141,
    releaseDate: new Date("2026-03-22"),
    posterUrl: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80",
    rating: 7.8
  },
  {
    title: "Orbit 9",
    description: "A sci-fi adventure following a crew trying to return home after a mission failure.",
    genre: "Sci-Fi",
    language: "English",
    durationMinutes: 116,
    releaseDate: new Date("2026-02-14"),
    posterUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80",
    rating: 8.6
  },
  {
    title: "Kantara",
    description: "A rooted action drama blending folklore, faith, conflict, and village traditions.",
    genre: "Action Drama",
    language: "Kannada",
    durationMinutes: 148,
    releaseDate: new Date("2022-09-30"),
    posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpfgGv-GX6gJ9VjrCQKywcyQ6EjBQfUhKG9A&s",
    rating: 8.2
  },
  {
    title: "Jawan",
    description: "A high-energy action thriller about justice, identity, and a mission against corruption.",
    genre: "Action Thriller",
    language: "Hindi",
    durationMinutes: 169,
    releaseDate: new Date("2023-09-07"),
    posterUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdpkqT4iPrVGV4NOyfkKqijk9zmNXPcjW8hA&s",
    rating: 7.0
  }
]);

const theatres = await Theatre.create([
  {
    name: "Galaxy Cinemas",
    city: "Bengaluru",
    address: "MG Road, Bengaluru",
    totalSeats: 60
  },
  {
    name: "Royal Screens",
    city: "Chennai",
    address: "Anna Salai, Chennai",
    totalSeats: 60
  }
]);

const now = new Date();
const showData = movies.flatMap((movie, index) => [
  {
    movie: movie._id,
    theatre: theatres[0]._id,
    startsAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 11 + index, 30),
    price: 180 + index * 20,
    bookedSeats: ["A1", "A2", "B5"]
  },
  {
    movie: movie._id,
    theatre: theatres[1]._id,
    startsAt: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 18 + index, 0),
    price: 220 + index * 25,
    bookedSeats: []
  }
]);

await Show.create(showData);

console.log("Seed complete");
console.log(`Admin: ${admin.email} / Admin@123`);
console.log(`User: ${user.email} / User@123`);

process.exit(0);
