import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

// Single-file React component for a one-page education app
// Tailwind CSS classes are used for styling (ensure Tailwind is installed/configured)

export default function Home() {
  const navigate = useNavigate();
  const homeRef = useRef(null);
  const galleryRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  const [modal, setModal] = useState(null); // null | 'login' | 'register'
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  function scrollTo(ref) {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleLoginSubmit(e) {
    e.preventDefault();
    // demo behaviour: simple validation
    if (!loginData.email || !loginData.password) {
      setMessage("Please fill in both fields.");
      return;
    }
    setMessage(`Logged in as ${loginData.email} (demo)`);
    setTimeout(() => {
      setModal(null);
      setMessage("");
    }, 800);
  }

  function handleRegisterSubmit(e) {
    e.preventDefault();
    if (!registerData.name || !registerData.email || !registerData.password) {
      setMessage("All fields required for registration.");
      return;
    }
    setMessage(`Account created for ${registerData.name} (demo)\nPlease verify email if this were real.`);
    setTimeout(() => {
      setModal(null);
      setMessage("");
    }, 1000);
  }

  return (
    <div className="min-h-screen flex justify-center bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 bg-white shadow-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-sky-600 to-cyan-400 flex items-center justify-center font-bold text-white">ED</div>
              <div>
                <div className="font-extrabold">EduOne</div>
                <div className="text-xs text-slate-500">Learn • Practice • Grow</div>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollTo(homeRef)} className="text-white  hover:text-sky-600 font-medium transition">Home</button>
              <button onClick={() => scrollTo(galleryRef)} className="text-white  hover:text-sky-600 font-medium transition">Gallery</button>
              <button onClick={() => scrollTo(aboutRef)} className="text-white  hover:text-sky-600 font-medium transition">About Us</button>
              <button onClick={() => scrollTo(contactRef)} className="text-white hover:text-sky-600 font-medium transition">Contact</button>
              <button onClick={() => navigate('/login')} className="ml-4 rounded-lg bg-slate-900 hover:bg-slate-800 px-4 py-2 text-white font-medium transition">Login</button>
              <button onClick={() => navigate('/signup')} className="rounded-lg bg-emerald-500 hover:bg-emerald-600 px-4 py-2 text-white font-medium transition">Register</button>
            </nav>
            <div className="md:hidden">
              <button onClick={() => navigate('/login')} className="rounded-lg bg-slate-900 px-3 py-1 text-white text-sm">Login</button>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        {/* Home / Hero */}
        <section ref={homeRef} id="home" className="min-h-[85vh] flex items-center py-12">
          <div >
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
                  Welcome to EduOne<br/>
                  <span className="text-slate-600 text-4xl md:text-5xl">— Your pocket classroom</span>
                </h1>
            <p className="mt-3 text-slate-600">Short, practical courses and resources for college students and early-career professionals. Interactive lessons, quizzes and mentor support — all in one place.</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="rounded-lg bg-white p-4 shadow-sm min-w-[160px]">
                <div className="font-semibold">Courses</div>
                <div className="text-sm text-slate-500">Industry-ready short modules</div>
              </div>
              <div className="rounded-lg bg-white p-4 shadow-sm min-w-[160px]">
                <div className="font-semibold">Practice Labs</div>
                <div className="text-sm text-slate-500">Hands-on projects & quizzes</div>
              </div>
              <div className="rounded-lg bg-white p-4 shadow-sm min-w-[160px]">
                <div className="font-semibold">Certificates</div>
                <div className="text-sm text-slate-500">Shareable on LinkedIn</div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button onClick={() => navigate('/signup')} className="rounded-md bg-emerald-500 px-4 py-2 text-white">Get Started</button>
              <button onClick={() => scrollTo(aboutRef)} className="rounded-md border text-white border-slate-200 px-4 py-2">Learn More</button>
            </div>
          </div>
          
          <div className="flex">
            <div className="rounded-xl bg-white p-6 shadow">
              <h3 className="font-semibold">Today’s Spotlight</h3>
              <p className="mt-2 text-sm text-slate-500">Free workshop: "Build your first web app" — Starts on Jan 12. Seats limited (demo content).</p>
              <ul className="mt-3 text-sm text-slate-600 list-disc pl-5">
                <li>Interactive live session</li>
                <li>Project-based learning</li>
                <li>Certificate on completion</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section ref={galleryRef} id="gallery" className="mt-20 py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Gallery</h2>
            <p className="text-slate-600 mt-2">A peek into workshops & student projects</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* placeholder images - replace with your assets */}
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMSEhUSEhMWFhUVFRgXFxUVFhUVGBgXFRYWFxcYGBUYHSggGRomHRcWITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0OGxAQGy0lHyUtLS0tNS0vLTAtLy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIALcBEwMBIgACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAAEAgMFBgcAAQj/xABEEAACAQIEAggDBQYFAwMFAAABAhEAAwQSITEFQQYTIlFhcYGRBzKhI0KxwdEUM1JicvBDgpKy4RXC8SSi0jRTY4OT/8QAGgEAAgMBAQAAAAAAAAAAAAAAAgMAAQQFBv/EADIRAAICAQMCAwUIAgMAAAAAAAABAhEDEiExBEETUZEiYXGx0RQyQoGhweHwBSMzcvH/2gAMAwEAAhEDEQA/ANE4en2Z8jUJYSrDgR2PQ1CWxvWd8DULC0oLXqilAVQQgipfgf7s/wBRqLIqQ4ShymGjXbcVa5BZIW/nb0r27uvmfwNDo7BmkTtqvryNKN9SV11k6HTlV2CN47htthOUA9486jsTwd01RpA5Gpq8dPb8a9vHst5GqcUWpMqi3f4hHiKJR/CR3ipHhFsEMCAdt69vcKWSUJU/ShV1YTasACztrXZaXesXF+Zc0c10NNLe9fA6GpaILAp234im1ceXgact71ZQQp7hSwDXiCn1WiKEBa9y0JjOL2LU57igjcTr7VB4zp1h1+QM58BA96GU4R5YyGKc/uos+Wuis5v9Pr1yRaRV1jmxmg8VisfdUljcC7k/Jp+NLeZdkxq6WX4ml+ZqMV4RUd0XYnCWCTJ6sSTUmRTk7VmeSptDcUkrTpFeZagI1FeRS3IGpIHmYqH4h0mwdn95iLYPdmBPsKiVkskyK8iqVj/ijgknqxcun+Vco92ioJviq73FVbS2kZgGuOS5UE6nKu/vTFhm+xWtGoxSHIAk6AczUD0K4u2KtXHa4LgW86q4XICoiOzUh0jA/ZrwJ3tv/tNLap0EA8R6U4KzpcxFsHuBzH2FVbiXxNwi6W1uXD4DKPdqzzHJiMQVa4qAqioIAXRdpA3NB3OFuO73rSsWNcsG5eRbrnxRaTGFWOU3DP8AtrqojYZu76iuotGMlyPq7BfKR3TWc8Q6SXrWKeyiW2VQphn6tjOXQHUE61pODGjeZ/CsI+IAjiFs/wD5bX/bWaEbdMtujSF43k/f2Ltrxy9YvnmtzA84o/B8Ss3f3dxG8Awn2p7FWgdaExfCbVxQXtoWHMqJ/wBQ1FU4lpkhFH8JHZPnVE6Qi5g8K9+xcuBkIARj1qGWA2aW9jVh6Fcba7hbd26sNcEnKIAPkapqt2XdljUdpvIfnXXhJWROv5Gk2MUhY67xvp30+41Xz/I1OQRh7cDskjw3FMY/iKWVJvOiLHzMwUf+41D/ABC6UDh9gFcpvXDFtGk6AjM8DkJHqRXz3xTid2+5uXWLuSSWczEzsNYHh4VaVkPoHhHS7AklBirWYmAC2WSDGhaAas9t51BkECCNZr5KFw8sx8YjeKvfww6Y3MNfTD3HmxdYLBMi27HRlJ5ToRtz5USjpRHuz6AtWySf75UziOHIVllE660vCYspOZZ8R+lPNiw4OkROlSVUCrshsRYAtqY50zaGoo3Fj7IeYoS2NqUMDLa08BSLQp6KNAmVcT4YL3E2tsSA5G28ZSfyqwv0TsW8kW5PWKCWJMg+FAXzl4uDBOo0Ak6qw2qI+JHS+8l1rCMUQBQVyhWzRM59xofoKRiinfnZsz5JrSk9tKLFx7G4TDL1Ze2rSpyIJYQwOoUaesUDiemOBZWXOwJUxKGNvCax7E4wzPfy9femWvydY99fSa06DGnR9GdDMSlzCWsjq2VYOUgwddCBtXnSTpKmDDFrbvlUMcuUQGMD5iOfdWAcM4/ewrh7LsCCJgnUAcwDrud++rd8Q+KftS4PEAAdZZaYJiVeNJ135HUUWLF7SgTJO7kS2O+LTn9zhlHi7T9APzqucQ+IXELv+KLY7ragfUzVZrwiugsGNdjM5yHcZxO/d/e3rj/1OxHtMUGFp0ikmmKKXANjcV4RSjROHsCMzfL+J7qGclFWw4ptmhfDvjVvCYC69wx9q0f6Vqn8f6Q4nF3Cxunq50RdgPEc6i8Tii3Z2A2Xl7d9MLa5qcrDurlydybNUVSol8OdJOvuKHxT69lte4/rT+DxAZDJGYbjnUfirPOahY01zXUCfI11cHfvB9K6hLPqnCbN5msF+JemOQ/z2z+FbN0X49h8WhaxdDnUlT2XWe9DqPPasa+Kkftif1J60zF94VI2FwCARB8jSNQJ5c83IeYqkJw4asHQDORoWtsNdBKkUZfs4gWXXM8FG7JbOCIncifrQye1gRyLVT2K/wBK+kNy4xVHIthsoVSRP8x8aq2G47ftki1eZRMdkt+vfXvGS1sy5AOoG8+ceVReCwt26YVZg+Q/Ckqqtm2ndJGodBOlz3r64bEktn0S5ABzATB75/GtI/YGHytz05a1jGB4abKpcB+0tkODvqDmrb+G49LwGRgSMhYD7udcwoY6WDlhKO5jvxuw94X7D3CSptlV10DK0tpsD2l1/Ssvf0OvITrHMnevpX4o8C/asC+US9k9avfCghwP8pPsKwq30bLgHOFncRPKN6epKPIuMHPgrjHv/wBv0FSHC+GXLnaAIA5mRPlVhwPArVsz8zDmdfpUxMwANaCWddjRDpHzI1HoZxlcRYth3Bvi2OsWe0chKZ48YB/zVZ7KiG9ayLoqSuLsOh0GfPrpHVsDPlE+laKnSnCqSrXVBPPUr/qGlVCWpCsuHQ9grFD7IelB26NvEGyCDI0MjUUGnKrYoPtU8BTdoU7RIooRAPGVUmPlM/5Xrzpx0VXF3Cc2Vp7UASQPlj++dOY3As/FQw0VQmZpyxJMAHvPcPGpLEcQtm69tXBdDlZZ7QgRJB19azW4p/E20pOP/Uzk/DlPv3DPpFG4foJhVUlixMbztVpxB8aCxdturZZ+YUMcsm+RzxQrgxzFWVDsEHZkgTvE1N8UwRt4HAk/4nXuPAG4AB9J9ae4hw7qyQwM93nt71c+O9FGuYLBWwlxntYUgC2FI60hDDk7CZroYci1JnMzQasyukmrjhfhvj31KKg72f8AITUthvhNePz4hAP5VLfUkV0HnxruZtDM4NIYVsGG+EuHH7y/dbyyqPwmpXC/DfAJvbZ/6nY/SaW+qgEsbMJRZMU9fIJCrpl+tbP0x4fg8Fg3NuxaR37CdkTLbkeQk1iiHtGe+suXNrHY4UEX8FzH9mmuqkCpG0dINN3FjWkjQELDef4ivZ1/uaVijGo8/wBaZa6H7Q0PdUIKYLXlI6qda6qsgY958O6YjDuyndHU6qeaz+XOveL8efGuj3ABcVlDZdAwHOOR8Ka4G+fNZacr+sHkRQWL4dctt8p0O4/GijLSypRtWjfuH8Ps3rZZ7YMlgQecEqZ9qkbN+3cQBGBBECNdBp9KpnQPGYq/YLhlGUwVYsJJEltAQNSeVF/9Lxaujg6W2kKlxCOUiGVdDGutVQmmtqBuIYMBbglWVHYZm5R3zsRMVB2L6nRSD5CParDxXi9lbvV4sGy94KQDorgEgHMpIBkxv+FQ+G4VbtXyzB230ks2gMAetYZwcXudjDk1RVfyN8Nx2a5kjX+HKdAObOdJ8BWifD6xka7AOXsRAn+M/nVCtXgH7vMAGr30Z6Y2bYTD3FYQYDjUFmLGCOXzfSjxVrQPUaljaW9/+li6UcQFrD3IJDsCiEaEOVMNr3RPpWMWMPnRs4KamOegPKtO+JFz7KywMobhEjbMVzLr5Kw9RWP3sS6gZCc9u8RE6GFfQjuOUe9aMmNy4E9M4xhb+RwZbZ1zRO5ED6mi8Sl1lBtrI5jNlJ8JjQUhUtXct4KBnGYeE+GwNH2b+VChEa/Np+X51j3s2reJF8XxL2rVsTlLuA4UkKR8wXxAyg+YofBYssJJ1JPsB/5prpHjBcuIo2UMx9so/E0xg9I8UHu7NW7Ano3ESa10vTz/AD7I034dcYJW7hWJIgXEkkxBAcCfMH3q4rWZfD9h+1680cDzjb2B9q0xTUmtzFlrVtX5Elap0UzZNPqKiEsq6JbPE2DgEmzKT3hhMePP0qI6YcPcX0uWxmZXHZDdpzmGktMaAz4U90qwjnFh1BACfPOUAg/xGINRXGOkSWcS+ZXuQnZiGjOIkcyYkc+dK8V/dfY1xwLaSfK/gr+IsvdJuRcKknspcaUPcSI1HlR/Bb1xnNlusACBpcTuYAzcvXuobh/SO0rzBQOTow1zMd9QB/59juJcQVAz7FgAF8BO/jJNC2ltXwGqMn3+IPj1OeVGYhgIP8MSzfhWmdG8EbdhVYsSSzdokkZ2LBde4ECs56G4gtdQ/Mp6y40if3Ztqv1c+eWtFTj1nNBJVgef/HKigqepic+S14cfiSx3ihmHaaNvz50gcQR9VuJ7j86QbDyGRwEUdpYksTsc06U2/Iy0PkVE8TxhRwAdxJExptM/lUsAaqHSjEG7c6m0D2R27inUDmoPrVSkoq2RY5Tkq89/gVH4iYsXbuFRbmdesIaJIlhpr76VVcf0fuhyAk+O9SnGA+aMhABEAg6QdI8asWD4gj2hdYxA7Q5z3VmnlkqaOhDFF2mUB+E3V3U+lNXrbAaqR51p64lWWcgiozpVw4Nhi4ABEGpDO20mVPBFJ0ZzeUFIO8Go/g+jGR691SSbRQvV9Xr3/nWmUqRmhG2PssaV1GpbzANpqBXVNiUXLgvBLVtRlUT/ABRrR+OwqBDIERuY5UJheJMWCpkad8mZ8vmdAKkeJYO47IFKgRJJXMZ7wCYmsVNv2mdC0l7J3w0YFcQFHZW+VHLQKDt61cjiQwIE9nfT6ztVX6CWsjYpd4xO8ambNskmNNyalsUgsYW+WBGrHcMSGfcSI2OxkaV0VdKjkzdSdkdxDhmCx1w38SjNaw6Zc7MyK5JmFVYLDxnXSBzIWI4Y+IHW20KIwIVRCsmTKoXKNeTeII8RRnAxZvX+vS5cezbsk5HYtNxZ7R7m2EAAaVZeH4bq7SoeQEn+bmfU1m62TilHuO6aVNyRk+Pwdyx/hOzHYwYHizGj+AYZ0K3LnzbgclEaux8pgVbOlN4W7cgBrhMANsNQMx8NQI5kjxil9JelgMCxbCssm8d0LzCoknQTBPiY5Gr6XDkyLW1t2GZ+p/CTHEeLnFWrloaKtxch/nUNDnuhgNPCqjxIFLrOBuFcj+ZCD/tzVI9Er7PhnuMZi6xmAPkQMfqTTnGkBCXOTABvXc+xNa5Rp0Mwf8ap+j39BnhNns3bPJWLJ/S/aEe9Rt+5ctN8vaYwpO+p35x36d1TfR+1mAP3kBtt/k2+hFRPHLgN5mBzLbTcajMxC+uhb2oHBPlB8O09/g7+hDYgSXfmYA/v0qROjR/Ag9zIFdjcGFa3bBmbqye9dz9Jon9mL3GVebfgI/I+9EVT4e3x/d/sSnRZ+rvWW/nE+Tdk/Q1raCslfD5IA3UCtWwN7rLaOPvKG9xNLyIT1C4e/pXoHXcQLaF22H1J0A96pWP6Q3bh+cgbZVlQP19aO6aY8oEQaqO2w9YH0k+tVIntGNm1HqKzzk26Jigqtkr+18mPZeZJOxjx5Gqzb4ibV2+t0KzHKbfWbMqx2Q24I0I7tKkX1BVhod/1qM4tY6y2bTpmJKlXmCsAhmEbtECPCddqBJWNcnHdAPSHGq9ovctqhI7MPnJMb67VVcRxS7fcKskxAUeA3/5qVxHRrNqLzMvIHlR2A4YtlYTQndoGY+EnWPKnxcVvyKyPJLjYvHQG2gw4IYM47DRplymcuvfMzzkUvF3wbjkbyR6SaqvDrl2zcNxHMmAwbUMAIEjwA33o05mJJaJJMDx1ihlK1QEMbUm2S6Eb7etGYLity2ZS4R4TIPpVcCjvJ9aWja6CKBDmvMuV/pViFuBMgyPbJW5yDKJIb++dE4C0FXxOpPeW1J9TUNgsTKshEypEGNZHjpRHD1c2bn2TWYMKuYHXmRGw5x40GRNvkLEkrpBOPWdwI8qgcdhUUEqo13B/I0pc+YJkxIuTqWJZD4hpyx51IYqwOrYPvH1oFGhrZF4rh97qD1BAUiddTryHdRfELX/o8h36vXzij+tVLCywkIOe5ihMRfD2J7029KXbtB1a3MhVdfP9a7H2JtikFu3HifxonGPlt61uyPZUYsXLOwF6LajuFdQOFvdkev4muqwbRtQthUJUCeXKmHxIGWRrOneZ5ADeoWzxMOMrEr5T+VN37yEOiicgPWFkUiIUmczKo0b5nbL4GYOfFB5JUbckowi5MkOiPHraPfFwMrXL7Ed+wRVyHUt2AIEmTRnG+KYfiOGvrhbhuNZtlioBUyxCgGR/V6iqZgbvU4iVGbtdlQVAYmGtiYtrBOTZY2yg6TcuB4K39sqKBcvTbNwCA4UllYjnorQeYg/eFdTFsr8mc7rMajJaeJK/UrHQvirJctYYADrG7R1nsktljl8h961izczaczVD4/wZVxmE/Z1hwPATkJJZo56n3pzp3xw4ewbQJV7gcyN1sjQnvBbbymsPVL7R1CjDv/JMX+vE2xv4kcQUqiWe2GbtXJPayrEWypHZGbfnOnjHcD6LWcVhrpKmzkywVZmmZ5NED15VWOPMr4lRaZgvVZtZGuaIHhEUZf4/fweHhWJFxtw2p7OkhgZ58+ddOGKaxqnRlck57k/geE/s2CNlWzavrETneNvL8KDxSg2ik8o9aYfpTh3w6fay8JnGRt8pzchz7qGTiy3NE15EFWH4is7TW7OrjnCkk16O/UYwN1pe2DBuKG9VMP76+1PY3BLbwv8AM9wT5KD+tBs5S4r/AMLAnybRvz96kOPXZCpyE+s1Wwzdrv6qvqNC3/8ATO20Nqe9UKE/WpbABLKdddMAgt3li2sKu5MRURxLS3hgeQJ93UmrBbvJ1CCAewsk77ClZMmiveXGPl9V+XvK4vSO5ir/AFWHwxZjCqGYBj4nkvvyrYOjuGuWsPbS9lzgGQhJUSSQASBMTWP8HuCziVujTLdDGO7MJ+lbetXJ2kY82r8RQumt7/1L5SdAoIPyyEGngPH+zE8PaZXmpkTvB/QzU70xdWxJywMqhSY1JEgyOYquG+EdXBETlMbQf+ayvkbHhEsLQOvoa8yZeUjuNGWlB1764WtY9vGqCBWwi3NVMHmCN/MUxd4P4AeWlSL4eNRTTYgzFQhFHAsOf1pSrG9Hlc1NXU5VZAWvEGs+IrzEmB/c1B8S4nkUQdzAFFFWA3RbcNfykGOc791WrEX8wyo9seBPa18OdZ3wzjNkgKxbTSdx461d1wH2CXHzEOsgATp93MIOhEVJR7hY5K6YdjLwjsmorFdsAE6c/Go7GY8KMq7Dwj6UjBYgsaUhzHLy2ndBcJtsxgSdAJ3jxpjF22BP2mVVkQANYHOg+mPA3ZTi+tRURFQo5gs2ctCnv1AjxoPDcUs3LAW7dZbg00Ez5HyA3pqwzlTUWwI9Rji3GbSM/a4RdPmfxpzi7l0DfdH1NN8USCrDYjU+PdT2FwpuWSzXAEX7sSWJ2Ap6i2ZbSsDw1zsj++ddRr8PuTpbaPKuqtytjQ+oNsZhbJ00Mdn/AF/LHjNN4XC9WYuR1zsbg/dEkkAfZAh7uigCUtzoSGANM2MWjypS0zeC2WJ8+ps3B6a0+99bdvIRlUzNsAohB01tsLKMPO0/ka1YcEMe6F5c08mxH4lSMQJLBuyCQXD6iN+uZ80R8zhj3CYqeXGdWCsm0SrG2LYlAbSwq5gIJWcubUTm1OqrW7N83byqsLlUqNbbAABo7AS2rCW1VV96nDw5blvMbgtkcwGKMQkBTcJOUdwYxtERAKGlJtvaw+qt6I1uopBHR/jZxWMskgBrVm7nI2MlAIHjJ9qq/wAUM7454aStlFy96MLjN6Ax6sKK+Flm4uKuu516uD4ywIPlERVv6V8AS+jX00vARP8AEq/d89dDWKElDq38PoC03iRA8K6Llr2e/afL1UAzGuZTsDO01E9OMFhWtWxh3ct1pUoZ0IEfeHfWhvxACynflUEbRoJnyqhf9BxNx2+zyAXDcDXDCzJI03ZdZ21rbiySyt0/1E5IaKtFRscGuq4GQbQZdRlA+8TMVJcKsC0zrLF/m1VgI20J3qwWLvUuVuEMwU54jLmDdmJHMAa/zVaON3MG+DtmAjCXQsZIzjtCSZMkbVOpjKOPTLdPyC6aX+xSRnWJeTrz099R9QPej8T9olg94ynzGlRvE0Kkgb8vMar9QKO4bfDW9PusHHkwn8dKy4ncTpyS1b1+af7Cukh0sgfw3B7KfzinbV4m0vmfbMSPoRQvGLkm15t9cv603wK5ntkfwNHsoH5fWgzr2QsbWv8Aq/QRiGyOD906N4A8/rW1cHxk4S3dOUkWQxzGFlU1k8hIrHekVgKLd22CUZIdZntLo/8A8h51Zui3SzJgRh+ra44zopEAdWwlWMjU9oiP5eVHODhBX5fMyzaybx8/43ALY61jcLMXYljJKtJMnbxmhON4Q5TB3GvKfbn3GjVeBlZCvdpp+oPlUdxcF10OblAOvh5/3qazrkN8E90cxfWWlbnGvmNDUuTIjY8j41EYfhD4C62GdsxXKc20lkVm05don0ipK5tIoXyWnaHbeI5MI5Uq6i70K3aGnzDcd4qPvM41VpB5cx4VRYZdX+xQV67B0PrTX7Q0GovFcRykg/TnRJWC3R5xbFGIBquYu0XgsYAJOnOB3+tG3sXJ1jy7vOg8VegE/wAw9J0/vzrsdN0aUdWT0+pxup6xylpx+v0LJxDgwXD2rynLFoFhqc7OwC6zoY19DWpdAwTwyw6qc/VEKG7wWUeSkifI1lnEce13AYd2IJllMKBrbNwDbbSNvyrZOiIjBYdUgBbagT3AfjS8teEl75fMbC1lb90fkQXEOi919cgzR/EutUjivFGwjuhUdYhClSYgkSNtxBG1bUTz08zWHfE7ANbxz3COzdh1O8wArD3G3iKR0vS45zqQ/qOsyQhaITinFL2Jy9c3ZX5UGigncxzPiajDclyBoqCNPTQeJOnkK9N3toPOvOGKXPZ+Z7og+OYRXbSjFaY7I4rcpPVLd/Vljbo09zAKSACxZ179NAPp9aqvAb72bi5EW42aAjbo07gGtx6Q4a4EyIdG3gag8yKgujXQ5Bf6911Guo3Pf4VzHC9zq+KlsJwnALzoGcDM2p85r2tCVQBXVWwrc+dsRxprg1AJXXt3Lzz/AJblxlNCHGFjrlHgAqD2UAU0vCLxiE92H61Y+j/RllPWXVDEfIo1E/xMOcd1YpZfNnoMVQ+7H+/EL4LhwFBhSZn/AAX8JEkEf5WnwqU4hxkW0WyHHauKWGsySFGpGu8668zrNeYnDOxBgKduwpK6d4mQfGoLHcNYu+a1nfdbi3oAIXswmgJnvNMhnUvZrYw9RhaubdsM6L8RjEFWfISpyuANZghWnQ6Qe/XQ1a24vKAHQ93f/NHKe7yqgWeDX8ys1tj8pJU2yQygQw1jSAPSrdfwri2txVLlh2hoLmb+ZQSY8p9OeOeNyyNpcjcGSEI+0x65f0LMYA1JO1N8Q6TWFtW2Z5OTLlWSTkJA8uzl3Iqy4bD2lsoWUSVXMAMxzFQSI1jes34rwq/duXsmDuZS7Mhb7OD3wYkHu8q19LBQlbM/VZvEVIiuMcda8/2VtlzCJOrSNwI0GmWpLovhrDXMNavsWNy6FYD5UDMdWc79+nvVgTANZshLWFuO2XZEzEEjXtE99QHCuimMNxetstYt9qbl0ooWbbgaZpmSNK2ZMikq4Rngq+If0+4clq662nDKD2WUgiIB3Gmm3pVT4NjcpIO0mf6WP5N+NWfFYWzYQYfrhdhS2ZBA3k6yZAnlVdw/BTcYvbfKJiGG5ImB6a1z4yUW/I6XtNRa5CeI3dEj7pb/ALTXnReTcvKoJJYAAakmW5U4OGZYLNmE8iBMab6kbd3KpnoZZQYsECCZaBoBAIG5k6n61eScHBpMJa1NOv1ssy9F7ZsBLuYlodhmgKw3Ajw38qXw3C2sMmTDqq6kksC7epNTVxZlj6eBqC/ZritcuHVNI8NI19Z96zeJKUUm+OA/Cim9ud/zCbt5Lwa3dVVcCZHysANwOXl61UcRgrhxFuygGcuAk7TI0Y/w85/szWMvIWABklgo9dD/AO3N6TT7IrYqAwDthbxkNDoyAKHEajcifCnQVoxZXolS4YrpXZxFu5h3xZQ3rloi4bZJQsjmCJA+6V5cqZw+JHPY1A4bFXbvC7eIu3bl11xb63GLFVZcoAJ1y9iY7zSsNjgfzoci9ph4ncUTt1spkelIuXVbc5TznY+VCYUPdYWkUu7fKB/e3jU7ivh9fa3L30TSSNWj10pe17hSkkin8WbKcuaT3Az+FQbtJ0BnvgH9YqycV6L3sOsrDoN2SZHiVOp89aG4TwTEYggohCZoLnYd58fSu70sOlx4/EUk/f8A3j5nB6nJ1WXJ4elr3fX+0VlM1xgiqWZjACqSSf6R+VWL4hcMRbOHxdm0bSXbYt37WUqLd5FM6HXtQ3+kHnWj8E4HhsL2rcdawhrrQT5dwFC8ZdbrHC4m1mRxOdflJGoDDdG0kEcxWTJ/krn7K2Olg/xtRerkp3QfiKWsLmuRlW9eRp5B8p0rWujN2cHZZY1trHIVk2P6N9RhblmyzXC95XUNAOsgiduQrQ+iGMFrB2LdwnrFthXTfL7aVnvHbmnyx04ZEoxceF9SzkhhB3gT51RfjBgS+Ft3VE9S+vfleB+IWrGOKpmy6x/SZnwHtTHFbdrEo1g3BDKQ6hgTB8J0jf0puDIlNNCM2JuNS2Pn3MMxI+6DB2mRH9+VaR8Lui6dSL+KssLgf7POYjLzKciGB+Yd1WXhnRvBYQlrVuWYBS1wlzoZ0nRfSjBipYg/eEa945H+9a3ubkqRh0pMlEtyQfA/U6U+i+FD23g5Y0Crt4/+KIzciIrOObOzV1JLCuoqBsxXA3Q776Cpz9obcSI8iPbepCx0Gw6nNbzAxE6c+8Ez6GnMT0VuGAjBV5mCG/MetcyXTNM7UOri1uV65jmALDtZ9FNq5BXKSGzLPpudqF/bLSn99bHg1wT9TVgfoCLhXNcMaBogMyjlmEePvRuE6AYVNsMx82H5mtEMKXf0/kzZ+pc9ktveVi1xywP8a1//AEH6VI4Xj1o/K4b+jtfhVqw3Ra0m2HQeZWR486nOGcMsmQN1Oo2ijqK7v9DM267fqUD/AKlii7HCoe0F/fWn6uRpJmIMcwaPtYni52XCT4LdP/cK0FsEs7AADlzNRl+22YlWEchGx75o5zU6SVbAYsbjfe3ZW7l/jCIbjHCwokgW7pMDmALlQeM4hdxiA3nw7IpiVF1YnQzLmPE/WtMtg5RmIJjWBpWbcb4K+DuPftKXssSXSPlB5ilaL2b+X0HLI47pBi9D7eYlrdrURmN4js6GAgELsNR3b0a3RLDZSq3FtjX921sbxrrJJ0jWaRwrpBcWyDYy3EA0RjBHgGG3kabt/EJ2JV8JJG4DifZhWec54tmtvM1QXj1XK9/1C+HfD7DwrS90KCoLXNPH90BrRlnoRYtOLtpWDrMDOSNREHN50LhunVkb4W6n9Itn8Go6102wx5Xx/wDquH/bNK+0Y2t0G8GdPuRuJw+MzGMOxVjrqgA8fmo18Jee11bo4EFTAAJBiIInWj7XS3DH790f1W7w/Fadu4wX2AtYh1WDOQJqZG+dCRtyjeixTxN0kXNZ2t1S+DKvb6EJmzBr4PKTMeWmlFWOguFBzXEYtBXOb11GyncSrjSrKmGA+Z7j/wBTt+CwPpTqZV2UDyA/GtepdjI8UnyVpOhWDS29q0jhLkZl6y86nKZEFiQDPMUzZ6C4UfduDyuE/iDVw64No2nlSnwx3UzQvSyaZoiujXA7GDZ3QuSwAGcgkDcxAHh7VI8R4laIFtyQXnKB2mOXU5VGpgV7asMdwQBz/SheJ9H7OIy9arEr8rKxtus75XWGHvSJ+GnTJ7SdkTiGUnsSR/MMv0oU3mGgYjyonitk22KiQBtm1JA8edQ/Wma572OtDeNjju0zJnvoe1iCituTPZnWP+KdOIin+G2RcuKnedfLnVxtugnUVbAOGYPFu9x1thkZQFYmIOswPbWlng+LBkIwaN5EH/itERQoCjYUxibnaVO/fyFdaPSR7nIn1829kjMMVgMeTBRzO0EfrRmG6IYzRyyoRqNTIPpWkaA+NeFgNatdNBMB9ZkaKhfw+ICiVkx2su003heFXLpW6TlAMEEbgGat7PIofEaLFbYydUYZRV2KWyFZnkktHoANAK8EHU0g3hA15UNevaQKFRLbHLuMEmuqO0rqbpQFsetiiEplKeWsJuHVc99Oi4f7FMCnRUKYoXPAfWh7t8JcS4NNcra7qdvY09FD4uzIIqu5CaxbQszvUTYViTmAjlUficazZVP3dKM4Ve3BmrRd+8kQaGxSK6lSdDofKny1MdSJ3okgo6WnZkak4HHNYn7NjpPcdj+VHdLcGQn7Rb0ZNyNJXxim/i/ayX7NxdyCNPAgipW++fCGSDmt6j0psY6o0Z5y0ytEr0O4jav4cG1btrciGDd/nuak7eBv88Phm8mK/QoayroniHtoYkEPpvWt8K4gXtqzAgkag0qeCKSZpx9ZO2hSYAjfCWfRlP4oKKtI42sAf0lKKtYkGiFIPfS9CDfUzfIAWf8A+2fdf1rwl/4D7r+tHsPGkC0Tsamkrx35AaK7GAp8zH61L4S3kUA6nma8toFECvS1WogzyuSoID+NcfOhs1LS7UaF2R3HOEteAKtBAiDtVXfo5iAdk/1f8VfhBpDqOdJlghJ2x8OpnBUjPT0fxI+4p8monhCtYujrEIzaA8gT41c3WmntA71S6eMWpIKXVSlFxl3GheNBsSbwPLKaJvYIkyrx4RNR2P4deMFSpZdtSAfA10IyRzpRZKPdUcxTJvChUwxHzW9ecGdacDKORHpU2K3HC/dTN016bw76Q7AirIC3LlCXbtOYgRNRly/vMedNhuKlsPHEV1Q93iFoEy4966naULtltsmiFoLDvRqGuYdIWKcFIFOqKhDyuubUsLSslUUU3ivGXtOW6nTmTUVc6dsNgoq/Ynh6uCG2NRC9DMNM5BWiE4JboVKMuzKg/TW+diNe4Ui7x7EMOyXJ8BWg2OjmHXa2PajrXDrY2Qe1H48VxEDwpPmRlBtYi9BuW2cjaR+tFWuCYpjpbgERqa1QWVHIUsLVfaX2RPs8e5ROFdG7ibqJ7zU/Y4dc5xU5XlIlJy5HpJKkB2cIRuaMRYrqUKEs889qc65RSCabJoGpdmXsONi1FKF5e+hzXk1VT80TYdGLSYmvf2lO+mRE7ClkDuorfcrYeXEKPvU6MWp3IqPZR3UnIO4VZCRLIdmHvTXWr3igxbXur39nQ8qhAvrV7x7171g76C/Y17q9FhRV2TYNzCuMUH1I7zSWAGuY1dlBTWVPIUNf4eh208qrPSDpJcw5XIMwJg0sdMFS31l4ZRTFGSB2ZJ4jhDHZ/cVjvTniOKw15rLQAdVYcx+taxgel2FuiVuD3qtfFLBWsRhTdVlz29Qfyoo5HwTw1e6MgcXSZBJnnNdXtvEkACuorBo3vD3KkbL17XVnGhCmnQa6uqiCwaWDXV1UQUKWK6uqyChXoNeV1Qh45rwGurqhDyumurqhDylCva6oQ8NJNdXVCHhpJFeV1Qh1KmvK6qIJryurqsh1eTXtdUILV6Ua6uqEG7z5RNQ2LxZbyr2up2JC5lf40yhczbLrWT9JuONiWIGiKdB3xzrq6mZG1EvFFN7kPhMQQIHKi34jccdWXbLzBOldXUhNj392xsrXV1dTDMf/2Q==" alt="workshop" className="h-48 w-full object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop&s=2" alt="students" className="h-48 w-full object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop&s=3" alt="coding" className="h-48 w-full object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpI0lpBqlo2rVKqo-5gsHIv7Jmzt-TgrKmAQ&s" alt="project" className="h-48 w-full object-cover hover:scale-105 transition-transform duration-300" />
            </div>
          </div>
        </section>

        {/* About */}
        <section ref={aboutRef} id="about" className="mt-20 py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">About Us</h2>
            <p className="text-slate-600 mt-2">Who we are & what we believe</p>
          </div>

          <div className="rounded-xl bg-white p-8 shadow-md border border-slate-100">
            <p className="text-slate-700 text-lg leading-relaxed">
              EduOne is an educational platform focused on practical learning for college students and early-career professionals. Our mission is to make high-quality, industry-relevant education accessible and affordable. We provide short courses, hands-on projects, and mentor guidance designed to help learners build portfolios and get job-ready.
            </p>
            <p className="mt-6 text-slate-700 text-lg"><strong className="text-slate-900">Core values:</strong> Practicality, Accessibility, Mentorship, Community. We believe in learning by doing — every course ends with a small project or assessment.</p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-lg border-2 border-slate-200 p-6 hover:border-sky-400 transition">
                <div className="font-bold text-lg text-slate-900">Mission</div>
                <div className="text-slate-600 mt-2">Bridge the gap between college learning and job requirements.</div>
              </div>
              <div className="rounded-lg border-2 border-slate-200 p-6 hover:border-sky-400 transition">
                <div className="font-bold text-lg text-slate-900">Vision</div>
                <div className="text-slate-600 mt-2">Empower learners with practical skills for the workforce.</div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section ref={contactRef} id="contact" className="mt-20 py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Contact</h2>
            <p className="text-slate-600 mt-2">Get in touch or visit us</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 rounded-xl bg-white p-8 shadow-md border border-slate-100">
              <form onSubmit={(e) => { e.preventDefault(); setMessage('Message sent (demo)'); }}>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-900">Full name</label>
                    <input className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent" placeholder="Your name" />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-900">Email</label>
                    <input className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent" placeholder="you@example.com" />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-900">Message</label>
                    <textarea className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent" placeholder="How can we help?" rows="5" />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button type="submit" className="rounded-lg bg-sky-600 hover:bg-sky-700 px-6 py-2 text-white font-semibold transition">Send message</button>
                  </div>
                </div>
              </form>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-white p-6 shadow-md border border-slate-100">
                <div className="font-bold text-slate-900">Visit</div>
                <div className="text-slate-600 mt-2 text-sm">123 Learning Lane, College City, India</div>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-md border border-slate-100">
                <div className="font-bold text-slate-900">Email</div>
                <div className="text-slate-600 mt-2 text-sm">support@eduone.example</div>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-md border border-slate-100">
                <div className="font-bold text-slate-900">Phone</div>
                <div className="text-slate-600 mt-2 text-sm">+91 98765 43210</div>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 pt-8 border-t border-slate-200 text-center text-sm text-slate-500">© {new Date().getFullYear()} EduOne — Learn • Practice • Grow</footer>
      </main>

      {/* Modals: Login / Register */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-slate-900">{modal === 'login' ? 'Welcome Back' : 'Create Account'}</h3>
              <button onClick={() => setModal(null)} className="text-slate-400 hover:text-slate-600 text-xl">✕</button>
            </div>

            {modal === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-900">Email</label>
                  <input type="email" value={loginData.email} onChange={(e) => setLoginData({ ...loginData, email: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent" placeholder="you@example.com" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900">Password</label>
                  <input type="password" value={loginData.password} onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent" placeholder="••••••••" />
                </div>

                {message && <div className="mt-3 text-sm text-rose-600 bg-rose-50 p-3 rounded-lg whitespace-pre-line">{message}</div>}

                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => navigate('/signup')} className="flex-1 rounded-lg px-4 py-2 border border-slate-300 text-slate-900 font-semibold hover:bg-slate-50 transition">Create account</button>
                  <button type="submit" className="flex-1 rounded-lg bg-sky-600 hover:bg-sky-700 px-4 py-2 text-white font-semibold transition">Login</button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-900">Full name</label>
                  <input value={registerData.name} onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" placeholder="John Doe" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900">Email</label>
                  <input type="email" value={registerData.email} onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" placeholder="you@example.com" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900">Password</label>
                  <input type="password" value={registerData.password} onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent" placeholder="••••••••" />
                </div>

                {message && <div className="mt-3 text-sm text-rose-600 bg-rose-50 p-3 rounded-lg">{message}</div>}

                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => navigate('/login')} className="flex-1 rounded-lg px-4 py-2 border border-slate-300 text-slate-900 font-semibold hover:bg-slate-50 transition">Already have an account?</button>
                  <button type="submit" className="flex-1 rounded-lg bg-emerald-500 hover:bg-emerald-600 px-4 py-2 text-white font-semibold transition">Register</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
