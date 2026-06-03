import { signup } from '@/app/action/signupAction';

export default function SignupPage() {
  return (
    <>
      <h1>Signup</h1>
      <form action={signup}>
        <input name="username" placeholder="Username" required /><br />
        <input name="email" type="email" placeholder="Email" required /><br />
        <input name="password" type="password" placeholder="Password" required /><br />
        <button type="submit">Signup</button>
      </form>
    </>
  );
}
