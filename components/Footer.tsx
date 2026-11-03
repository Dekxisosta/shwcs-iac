import { PHONE_DISPLAY } from "@/lib/data";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <b>Ivory &amp; Co. Dental Studio</b>
          <br />
          A healthier smile, thoughtfully cared for.
          <br />
          Santa Rosa, Laguna (address placeholder)
        </div>
        <div>
          Monday to Saturday, 9:00 AM to 6:00 PM
          <br />
          Closed Sunday
          <br />
          {PHONE_DISPLAY}
        </div>
        <div id="privacy">
          <a href="#privacy">Privacy</a> · <a href="#privacy">Terms</a>
          <br />
          We collect only what is needed to handle your request, in line with the Philippine Data Privacy Act.
          Demo only: nothing you enter here is stored or sent.
        </div>
      </div>
    </footer>
  );
}
