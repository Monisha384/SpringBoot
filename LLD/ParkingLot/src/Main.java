public class Main {
    public static void main(String[] args) {
        ParkingLot parkingLot = new ParkingLot(2);

        Vehicle car = new Car("TN38AB1234");
        Vehicle bike = new Bike("TN38CD5678");
        Vehicle truck = new Truck("TN38EF9012");

        parkingLot.parkVehicle(car);
        parkingLot.parkVehicle(bike);
        parkingLot.parkVehicle(truck);

        System.out.println("\n----- EXIT PROCESS -----");
        Ticket ticket = parkingLot.removeVehicle("TN38AB1234");

        if (ticket != null) {
            double amount = Payment.calculateFee(ticket);
            System.out.println("Parking Fee: Rs." + amount);
            System.out.println("Payment Successful!");
        }
    }
}
