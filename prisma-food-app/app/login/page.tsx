import { login } from '@/app/action/loginAction';

export default function LoginPage() {
  return (
    <>
      <h1>Login</h1>
      <form action={login}>
        <input name="email" type="email" placeholder="Email" required /><br />
        <input name="password" type="password" placeholder="Password" required /><br />
        <button type="submit">Login</button>
      </form>
    </>
  );
}
