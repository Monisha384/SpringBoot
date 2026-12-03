import java.time.LocalDateTime;

public class Ticket {
    private final int ticketId;
    private final Vehicle vehicle;
    private final int slotNumber;
    private final int floorNumber;
    private final LocalDateTime entryTime;

    public Ticket(int ticketId, Vehicle vehicle, int slotNumber, int floorNumber) {
        this.ticketId = ticketId;
        this.vehicle = vehicle;
        this.slotNumber = slotNumber;
        this.floorNumber = floorNumber;
        this.entryTime = LocalDateTime.now();
    }

    public int getTicketId() { return ticketId; }
    public Vehicle getVehicle() { return vehicle; }
    public int getSlotNumber() { return slotNumber; }
    public int getFloorNumber() { return floorNumber; }
    public LocalDateTime getEntryTime() { return entryTime; }
}
