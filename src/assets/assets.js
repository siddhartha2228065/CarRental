import logo from "./logo.svg";
import gmail_logo from "./gmail_logo.svg";
import facebook_logo from "./facebook_logo.svg";
import instagram_logo from "./instagram_logo.svg";
import twitter_logo from "./twitter_logo.svg";
import menu_icon from "./menu_icon.svg";
import search_icon from "./search_icon.svg";
import close_icon from "./close_icon.svg";
import users_icon from "./users_icon.svg";
import car_icon from "./car_icon.svg";
import location_icon from "./location_icon.svg";
import fuel_icon from "./fuel_icon.svg";
import addIcon from "./addIcon.svg";
import carIcon from "./carIcon.svg";
import carIconColored from "./carIconColored.svg";
import dashboardIcon from "./dashboardIcon.svg";
import dashboardIconColored from "./dashboardIconColored.svg";
import addIconColored from "./addIconColored.svg";
import listIcon from "./listIcon.svg";
import listIconColored from "./listIconColored.svg";
import cautionIconColored from "./cautionIconColored.svg";
import arrow_icon from "./arrow_icon.svg";
import star_icon from "./star_icon.svg";
import check_icon from "./check_icon.svg";
import tick_icon from "./tick_icon.svg";
import delete_icon from "./delete_icon.svg";
import eye_icon from "./eye_icon.svg";
import eye_close_icon from "./eye_close_icon.svg";
import filter_icon from "./filter_icon.svg";
import edit_icon from "./edit_icon.svg";
import calendar_icon_colored from "./calendar_icon_colored.svg";
import location_icon_colored from "./location_icon_colored.svg";
import testimonial_image_1 from "./testimonial_image_1.png";
import testimonial_image_2 from "./testimonial_image_2.png";
import main_car from "./main_car.png";
import banner_car_image from "./banner_car_image.png";
import user_profile from "./user_profile.png";
import upload_icon from "./upload_icon.svg";
import car_image1 from "./car_image1.png";
import car_image2 from "./car_image2.png";
import car_image3 from "./car_image3.png";
import car_image4 from "./car_image4.png";
import car_image5 from "./car_image5.jpg";
import car_image6 from "./car_image6.jpg";
import car_image7 from "./car_image7.jpg";
import car_image8 from "./car_image8.jpg";
import car_image9 from "./car_image9.jpg";



// ✅ City List
export const cityList = ["Varanasi", "Patna", "Sarnath", "Bhubaneswar", "Lucknow"];

// ✅ Assets object
export const assets = {
  logo,
  gmail_logo,
  facebook_logo,
  instagram_logo,
  twitter_logo,
  menu_icon,
  search_icon,
  close_icon,
  users_icon,
  edit_icon,
  car_icon,
  location_icon,
  fuel_icon,
  addIcon,
  carIcon,
  carIconColored,
  dashboardIcon,
  dashboardIconColored,
  addIconColored,
  listIcon,
  listIconColored,
  cautionIconColored,
  calendar_icon_colored,
  location_icon_colored,
  arrow_icon,
  star_icon,
  check_icon,
  tick_icon,
  delete_icon,
  eye_icon,
  eye_close_icon,
  filter_icon,
  testimonial_image_1,
  testimonial_image_2,
  main_car,
  banner_car_image,
  car_image1,
  upload_icon,
  user_profile,
  car_image2,
  car_image3,
  car_image4,
};

// ✅ Navigation links
export const menuLinks = [
  { name: "Home", path: "/" },
  { name: "Cars", path: "/cars" },
  { name: "My Bookings", path: "/my-bookings" },
];

export const ownerMenuLinks = [
  { name: "Dashboard", path: "/owner", icon: dashboardIcon, coloredIcon: dashboardIconColored },
  { name: "Add car", path: "/owner/add-car", icon: addIcon, coloredIcon: addIconColored },
  { name: "Manage Cars", path: "/owner/manage-cars", icon: carIcon, coloredIcon: carIconColored },
  { name: "Manage Bookings", path: "/owner/manage-bookings", icon: listIcon, coloredIcon: listIconColored },
  { name: "Inbox", path: "/owner/inbox", icon: listIcon, coloredIcon: listIconColored },
];

// ✅ Dummy User Data
export const dummyUserData = {
  _id: "6847f7cab3d8daecdb517095",
  name: "GreatStack",
  email: "admin@example.com",
  role: "owner",
  image: user_profile,
};

// ✅ Dummy Cars
export const dummyCarData = [
  {
    _id: "67ff5bc069c03d4e45f30b77",
    owner: "67fe3467ed8a8fe17d0ba6e2",
    brand: "BMW",
    model: "X5",
    image: car_image1,
    year: 2006,
    category: "Sedan",
    seating_capacity: 4,
    fuel_type: "Hybrid",
    transmission: "Semi-Automatic",
    pricePerDay: 3000,
    location: "Bhubaneswar",
    description: "The BMW X5 is a mid-size luxury SUV produced by BMW. The X5 made its debut in 1999 as the first SUV ever produced by BMW.",
    isAvaliable: true,
    createdAt: "2025-04-16T07:26:56.215Z",
  },
  {
    _id: "67ff6b758f1b3684286a2a65",
    owner: "67fe3467ed8a8fe17d0ba6e2",
    brand: "BMW",
    model: "M3",
    image: car_image2,
    year: 2021,
    category: "Sedan",
    seating_capacity: 4,
    fuel_type: "Diesel",
    transmission: "Manual",
    pricePerDay: 1300,
    location: "Varanasi",
    description: "The Toyota Corolla is a mid-size luxury sedan produced by Toyota. The Corolla made its debut in 2008 as the first sedan ever produced by Toyota.",
    isAvaliable: true,
    createdAt: "2025-04-16T08:33:57.993Z",
  },
  {
    _id: "67ff6b9f8f1b3684286a2a68",
    owner: "67fe3467ed8a8fe17d0ba6e2",
    brand: "Tesla",
    model: "Wrangler",
    image: car_image3,
    year: 2023,
    category: "Seadan",
    seating_capacity: 4,
    fuel_type: "Hybrid",
    transmission: "Automatic",
    pricePerDay: 2000,
    location: "Los Angeles",
    description: "The Jeep Wrangler is a mid-size luxury SUV produced by Jeep. The Wrangler made its debut in 2003 as the first SUV ever produced by Jeep.",
    isAvaliable: true,
    createdAt: "2025-04-16T08:34:39.592Z",
  },
  {
    _id: "68009c93a3f5fc6338ea7e34",
    owner: "67fe3467ed8a8fe17d0ba6e2",
    brand: "Mustang",
    model: "Neo 6",
    image: car_image4,
    year: 2022,
    category: "Muscle Car",
    seating_capacity: 2,
    fuel_type: "Diesel",
    transmission: "Semi-Automatic",
    pricePerDay: 2900,
    location: "Lucknow",
    description: "This is a mid-size luxury sedan produced by Toyota. The Corolla made its debut in 2008 as the first sedan ever produced by Toyota.",
    isAvaliable: true,
    createdAt: "2025-04-17T06:15:47.318Z",
  },
  {
  _id: "6800a234b1d6f87293ac8e11",
  owner: "67fe3467ed8a8fe17d0ba6e2",
  brand: "Audi",
  model: "A6",
  image: car_image5,
  year: 2020,
  category: "Sedan",
  seating_capacity: 5,
  fuel_type: "Petrol",
  transmission: "Automatic",
  pricePerDay: 2500,
  location: "Delhi",
  description: "The Audi A6 is a luxury sedan that blends advanced technology, comfort, and strong performance in a premium package.",
  isAvaliable: true,
  createdAt: "2025-04-17T09:45:12.410Z",
},
{
  _id: "6800a2c3b1d6f87293ac8e14",
  owner: "67fe3467ed8a8fe17d0ba6e2",
  brand: "Mercedes-Benz",
  model: "GLE",
  image: car_image6,
  year: 2021,
  category: "SUV",
  seating_capacity: 7,
  fuel_type: "Diesel",
  transmission: "Automatic",
  pricePerDay: 3200,
  location: "Mumbai",
  description: "The Mercedes-Benz GLE is a premium SUV offering luxury, space, and power for both urban drives and long journeys.",
  isAvaliable: true,
  createdAt: "2025-04-17T10:22:08.732Z",
},
{
  _id: "6800a332b1d6f87293ac8e17",
  owner: "67fe3467ed8a8fe17d0ba6e2",
  brand: "Ford",
  model: "Mustang GT",
  image: car_image7,
  year: 2019,
  category: "Sports Car",
  seating_capacity: 2,
  fuel_type: "Petrol",
  transmission: "Manual",
  pricePerDay: 4000,
  location: "Pune",
  description: "The Ford Mustang GT is a legendary muscle car known for its raw power, iconic design, and thrilling driving experience.",
  isAvaliable: true,
  createdAt: "2025-04-17T11:05:33.194Z",
},
{
  _id: "6800a39fb1d6f87293ac8e1a",
  owner: "67fe3467ed8a8fe17d0ba6e2",
  brand: "Toyota",
  model: "Camry Hybrid",
  image: car_image8,
  year: 2022,
  category: "Sedan",
  seating_capacity: 5,
  fuel_type: "Hybrid",
  transmission: "Automatic",
  pricePerDay: 2100,
  location: "Chennai",
  description: "The Toyota Camry Hybrid combines efficiency, reliability, and comfort, making it one of the most practical sedans in its class.",
  isAvaliable: true,
  createdAt: "2025-04-17T12:17:44.681Z",
},
{
  _id: "6800a3fcb1d6f87293ac8e1d",
  owner: "67fe3467ed8a8fe17d0ba6e2",
  brand: "Jaguar",
  model: "XF",
  image: car_image9,
  year: 2018,
  category: "Luxury Sedan",
  seating_capacity: 5,
  fuel_type: "Petrol",
  transmission: "Automatic",
  pricePerDay: 2800,
  location: "Kolkata",
  description: "The Jaguar XF is a refined luxury sedan that offers sporty performance, elegant styling, and advanced features.",
  isAvaliable: true,
  createdAt: "2025-04-17T13:05:58.902Z",
},


];

// ✅ Dummy Bookings
export const dummyMyBookingsData = [
  {
    _id: "68482bcc98eb9722b7751f70",
    car: dummyCarData[0],
    user: "6847f7cab3d8daecdb517095",
    owner: "6847f7cab3d8daecdb517095",
    pickupDate: "2025-06-13T00:00:00.000Z",
    returnDate: "2025-06-14T00:00:00.000Z",
    status: "confirmed",
    price: 4400,
    createdAt: "2025-06-10T12:57:48.244Z",
  },
  {
    _id: "68482bb598eb9722b7751f60",
    car: dummyCarData[1],
    user: "6847f7cab3d8daecdb517095",
    owner: "67fe3467ed8a8fe17d0ba6e2",
    pickupDate: "2025-06-12T00:00:00.000Z",
    returnDate: "2025-06-12T00:00:00.000Z",
    status: "pending",
    price: 1300,
    createdAt: "2025-06-10T12:57:25.613Z",
  },
  {
    _id: "684800fa0fb481c5cfd92e56",
    car: dummyCarData[2],
    user: "6847f7cab3d8daecdb517095",
    owner: "67fe3467ed8a8fe17d0ba6e2",
    pickupDate: "2025-06-11T00:00:00.000Z",
    returnDate: "2025-06-12T00:00:00.000Z",
    status: "pending",
    price: 6000,
    createdAt: "2025-06-10T09:55:06.379Z",
  },
  {
    _id: "6847fe790fb481c5cfd92d94",
    car: dummyCarData[3],
    user: "6847f7cab3d8daecdb517095",
    owner: "6847f7cab3d8daecdb517095",
    pickupDate: "2025-06-11T00:00:00.000Z",
    returnDate: "2025-06-12T00:00:00.000Z",
    status: "confirmed",
    price: 4400,
    createdAt: "2025-06-10T09:44:25.410Z",
  },
];

// ✅ Dummy Dashboard
export const dummyDashboardData = {
  totalCars: 4,
  totalBookings: 2,
  pendingBookings: 0,
  completedBookings: 2,
  recentBookings: [dummyMyBookingsData[0], dummyMyBookingsData[1]],
  monthlyRevenue: 840,
};

// ✅ Default export (so `import assets from "../assets/assets"` works)
export default assets;
