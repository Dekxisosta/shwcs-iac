import { PHONE_DISPLAY } from "@/lib/data";

export default function PatientInfo() {
  return (
    <section className="alt" id="patient-info">
      <div className="wrap">
        <h2>Patient information</h2>
        <div className="grid g3">
          <div className="card">
            <h3>Appointments</h3>
            <p>
              Accepted online, by phone or as walk-ins, depending on dentist availability and the current queue.
              Specialized procedures may need an initial consultation.
            </p>
          </div>
          <div className="card">
            <h3>Rescheduling</h3>
            <p>
              Request changes at least 24 hours ahead. Within 24 hours, please call {PHONE_DISPLAY}. Completed
              appointments cannot be cancelled.
            </p>
          </div>
          <div className="card">
            <h3>Payments</h3>
            <p>
              Cash, GCash or bank transfer, recorded by staff. Full payment after consultations and basic
              procedures. A ₱500 deposit applies to selected specialized procedures. Refunds for cancelled
              procedures need clinic approval.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
