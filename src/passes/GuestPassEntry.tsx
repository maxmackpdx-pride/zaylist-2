import { openAccount } from "../you/account";

export default function GuestPassEntry({ demo = false, claim = false }: { demo?: boolean; claim?: boolean }) {
  return (
    <section className="pass-entry">
      <div className="pass-entry-stock">
        <img src={import.meta.env.BASE_URL + "board-posters/yes-coach-anniversary.webp"} alt="" />
        <div className="pass-entry-stub">
          <h2>Your guest list</h2>
          <p>{claim ? "Sign in to claim your private invitation." : "Your invitations and guest passes live here."}</p>
        </div>
      </div>
      <button type="button" className="btn-word" onClick={openAccount}>
        {demo ? "Enter demo profile" : "Sign in to participate"}
      </button>
    </section>
  );
}
