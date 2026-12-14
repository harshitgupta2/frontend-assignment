function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white" aria-hidden="true">
      <path d="M14.5 8.5V6.8c0-.7.2-1.3 1.4-1.3H17V3h-2.2C12.2 3 11 4.4 11 6.6v1.9H9v2.6h2V21h2.8v-9.9h2.3l.4-2.6h-2.7z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white" aria-hidden="true">
      <path d="M21 6.3c-.7.3-1.4.5-2.1.6a3.5 3.5 0 0 0 1.5-1.9 7 7 0 0 1-2.2.8 3.5 3.5 0 0 0-6 3.2 10 10 0 0 1-7.2-3.7 3.5 3.5 0 0 0 1.1 4.7 3.5 3.5 0 0 1-1.6-.4v.1a3.5 3.5 0 0 0 2.8 3.4 3.5 3.5 0 0 1-1.6.1 3.5 3.5 0 0 0 3.3 2.4A7 7 0 0 1 4 17.5a10 10 0 0 0 5.3 1.6c6.4 0 9.9-5.3 9.9-9.9v-.4A7 7 0 0 0 21 6.3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-white" aria-hidden="true">
      <path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm8 2H8a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zm-4 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 1.6A2.2 2.2 0 1 0 14.2 12 2.2 2.2 0 0 0 12 9.8zM17.4 6.7a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#002C61] text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-10 sm:grid-cols-3">
        <div>
          <h2 className="text-lg font-semibold">Filters</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href="#">All</a>
            </li>
            <li>
              <a href="#">Electronics</a>
            </li>
          </ul>
          <p className="mt-10 text-sm">© 2024 American</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold">About Us</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href="#">About Us</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold">Follow Us</h2>
          <div className="mt-4 flex gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E6CC1]"
            >
              <FacebookIcon />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E6CC1]"
            >
              <TwitterIcon />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E6CC1]"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
