export async function POST(req) {
  const { email, password } = await req.json();

  if (email === "azeyad514@gmail.com" && password === "1234") {
    return Response.json({
      token: "fake-jwt-token",
      user: { email }
    });
  }

  return Response.json({ message: "Invalid credentials" }, { status: 401 });
}
