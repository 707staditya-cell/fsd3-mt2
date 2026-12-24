import ComplaintForm from "../components/ComplaintForm";
export default function SubmitComplaint() {
  return (
    <div className="narrow">
      <div className="eyebrow">Campus facilities</div>
      <h1>Submit complaint</h1>
      <section>
        <div className="row">
          <h2>Student and facility details</h2>
          <small>All fields required</small>
        </div>
        <ComplaintForm />
      </section>
    </div>
  );
}
