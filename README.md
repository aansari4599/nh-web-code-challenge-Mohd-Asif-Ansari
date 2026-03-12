# Clinician Dispatch Dashboard

A **React + TypeScript Single Page Application (SPA)** that helps coordinators determine the optimal clinician to assign for a home visit based on **minimum total travel distance**.

The application simulates clinician routing for two types of visits:

1. **Standard Visit**

```
Clinician Home → Patient Home → Clinician Home
```

2. **Lab Visit**

```
Clinician Home → Patient Home → Lab → Clinician Home
```

The system computes the total travel distance and recommends the **optimal clinician**.

---

## Features

### Core Requirements

- Input patient address
- Toggle **Lab Drop-off Required**
- Calculate **optimal clinician**
- Display estimated **round-trip distance**

### Bonus Features Implemented

- **Browser Geolocation API**
  - Allows the user to fetch their current location instead of entering an address.

- **Real Distance Calculation**
  - Clinician and lab addresses were manually geocoded and distances are calculated using the **Haversine formula**.

---

## Tech Stack

- **React**
- **TypeScript**
- **Vite**
- **Tailwind CSS**

---

## How Distance Is Calculated

Distances between clinicians, patients, and labs are calculated using the **Haversine formula**, which approximates the great-circle distance between two points on Earth using their latitude and longitude coordinates.

Steps:

1. Convert latitude and longitude differences to radians
2. Compute an intermediate value `a`
3. Compute angular distance `c`
4. Calculate distance

```
distance = Earth's radius × c
```

This method provides a good approximation without requiring external APIs.

---

# Running the Project

### Install dependencies

```
npm install
```

### Start development server

```
npm run dev
```

---

## Assumptions

While implementing the solution, the following assumptions were made:

1. Each clinician starts and ends their route at their **home address**.
2. All clinicians are **available** to take the visit.
3. Traffic conditions are **not considered** in distance calculations.
4. When a lab drop-off is required, the system evaluates **all labs** and selects the route with the minimum total distance.
5. The patient location can be either:
   - an entered address
   - the user's current browser location.
6. In the data geocodes were added manually to make computation of "crow-flies" distance faster and independent from extra API calls.

---

## Limitations of the MVP

If this MVP were released to production, the following limitations would be present:

1. The Haversine formula calculates straight-line distance, not real driving distance.

2. No traffic or road data. Actual drive time depends on traffic, road networks etc.

3. The system assumes clinicians are always available.

4. The application currently uses a small static dataset of clinicians and labs.

5. Users must manually type addresses without suggestion support.

---

## Future Enhancements

Potential enhancements include:

- route caching for frequently used distance calculations
- map based location selection
- auto-suggestion while typing the address
- real time clinician tracking
- route optimization algorithms

---

## Author

Mohd Asif Ansari
Frontend Engineer Candidate
