import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class ParkingLot {
    private final List<ParkingFloor> floors = new ArrayList<>();
    private final Map<String, Ticket> activeTickets = new HashMap<>();
    private int ticketCounter = 1;

    public ParkingLot(int numberOfFloors) {
        for (int i = 1; i <= numberOfFloors; i++) {
            floors.add(new ParkingFloor(i));
        }
    }

    public void parkVehicle(Vehicle vehicle) {
        if (activeTickets.containsKey(vehicle.getVehicleNumber())) {
            System.out.println("Vehicle is already parked!");
            return;
        }

        for (ParkingFloor floor : floors) {
            ParkingSlot slot = floor.findAvailableSlot(vehicle);
            if (slot != null && slot.parkVehicle(vehicle)) {
                Ticket ticket = new Ticket(ticketCounter++, vehicle,
                        slot.getSlotNumber(), floor.getFloorNumber());
                activeTickets.put(vehicle.getVehicleNumber(), ticket);

                System.out.println("Vehicle parked successfully!");
                System.out.println("Ticket ID: " + ticket.getTicketId());
                System.out.println("Floor: " + ticket.getFloorNumber());
                System.out.println("Slot: " + ticket.getSlotNumber());
                return;
            }
        }
        System.out.println("No available parking slot!");
    }

    public Ticket removeVehicle(String vehicleNumber) {
        Ticket ticket = activeTickets.get(vehicleNumber);
        if (ticket == null) {
            System.out.println("Vehicle not found!");
            return null;
        }

        for (ParkingFloor floor : floors) {
            if (floor.getFloorNumber() == ticket.getFloorNumber()) {
                for (ParkingSlot slot : floor.getSlots()) {
                    if (slot.getSlotNumber() == ticket.getSlotNumber()) {
                        slot.removeVehicle();
                        break;
                    }
                }
                break;
            }
        }

        activeTickets.remove(vehicleNumber);
        System.out.println("Vehicle removed successfully!");
        return ticket;
    }
}
