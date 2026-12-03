import java.util.ArrayList;
import java.util.List;

public class ParkingFloor {
    private final int floorNumber;
    private final List<ParkingSlot> slots = new ArrayList<>();

    public ParkingFloor(int floorNumber) {
        this.floorNumber = floorNumber;
        slots.add(new ParkingSlot(1, "CAR"));
        slots.add(new ParkingSlot(2, "BIKE"));
        slots.add(new ParkingSlot(3, "TRUCK"));
    }

    public ParkingSlot findAvailableSlot(Vehicle vehicle) {
        for (ParkingSlot slot : slots) {
            if (slot.isAvailable() && slot.canFit(vehicle)) {
                return slot;
            }
        }
        return null;
    }

    public int getFloorNumber() { return floorNumber; }
    public List<ParkingSlot> getSlots() { return slots; }
}
