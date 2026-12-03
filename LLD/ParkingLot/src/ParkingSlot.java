public class ParkingSlot {
    private final int slotNumber;
    private final String slotType;
    private Vehicle vehicle;

    public ParkingSlot(int slotNumber, String slotType) {
        this.slotNumber = slotNumber;
        this.slotType = slotType;
    }

    public boolean isAvailable() {
        return vehicle == null;
    }

    public boolean canFit(Vehicle vehicle) {
        return slotType.equals(vehicle.getVehicleType());
    }

    public boolean parkVehicle(Vehicle vehicle) {
        if (isAvailable() && canFit(vehicle)) {
            this.vehicle = vehicle;
            return true;
        }
        return false;
    }

    public void removeVehicle() {
        vehicle = null;
    }

    public int getSlotNumber() { return slotNumber; }
    public Vehicle getVehicle() { return vehicle; }
}
