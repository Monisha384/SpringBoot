import java.time.Duration;
import java.time.LocalDateTime;

public class Payment {
    public static double calculateFee(Ticket ticket) {
        LocalDateTime exitTime = LocalDateTime.now();
        long hours = Duration.between(ticket.getEntryTime(), exitTime).toHours();
        hours = Math.max(1, hours); // Minimum charge: one hour

        double hourlyRate;
        switch (ticket.getVehicle().getVehicleType()) {
            case "BIKE": hourlyRate = 20; break;
            case "CAR": hourlyRate = 50; break;
            case "TRUCK": hourlyRate = 100; break;
            default: throw new IllegalArgumentException("Unsupported vehicle type");
        }
        return hours * hourlyRate;
    }
}
