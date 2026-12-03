# Parking Lot – Java LLD

## Requirements
- Java 8 or later
- No external libraries required

## Run
Open a terminal in the `src` folder and run:

```bash
javac *.java
java Main
```

## Design
- `Vehicle` is an abstract parent class.
- `Car`, `Bike`, and `Truck` inherit from `Vehicle`.
- `ParkingFloor` manages its parking slots.
- `ParkingLot` parks and removes vehicles and tracks active tickets.
- `Ticket` stores entry details.
- `Payment` calculates the fee based on vehicle type and parking duration.

This is a simple in-memory LLD demonstration. It does not persist data after the program exits.
