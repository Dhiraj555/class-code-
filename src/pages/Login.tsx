import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      navigate("/dashboard");
    }, 900);
  };

  return (
    <>
      <style>{`
        body {
          background: linear-gradient(180deg, #f6f8fb, #eef2f7);
        }

        .login-card {
          border-radius: 28px;
          padding: 3.2rem;
          box-shadow: 0 30px 70px rgba(0,0,0,0.08);
        }

        .brand {
          font-weight: 700;
          letter-spacing: 1px;
          color: #2563eb;
        }

        .form-control {
          height: 52px;
          border-radius: 16px;
          background: #fafafa;
          box-shadow: inset 0 1px 2px rgba(0,0,0,0.04);
        }

        .form-control:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 0.25rem rgba(37,99,235,0.15);
          background: #fff;
        }

        .login-btn {
          height: 56px;
          border-radius: 999px;
          background: linear-gradient(180deg,#60a5fa,#2563eb);
          border: none;
          font-weight: 600;
        }

        .login-btn:hover {
          box-shadow: 0 16px 36px rgba(37,99,235,0.35);
          transform: translateY(-1px);
        }
      `}</style>

      <div className="container min-vh-100 d-flex align-items-center justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-5">
          <div className="bg-white text-center login-card">
            <div className="brand mb-3">EDUVAULT™</div>

            <h4 className="fw-semibold mb-4">
              Sign In to Command Center
            </h4>

            <form onSubmit={submit}>
              <div className="mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email Address"
                  required
                />
              </div>

              <div className="mb-4">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password"
                  required
                />
              </div>

              <div className="d-flex justify-content-between align-items-center mb-4 small text-muted">
                <label className="d-flex align-items-center gap-1">
                  <input type="checkbox" /> Remember me
                </label>

                <button
                  type="button"
                  className="btn btn-link p-0 text-primary fw-medium"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 login-btn"
                disabled={loading}
              >
                {loading ? "Signing In..." : "Secure Sign In"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
