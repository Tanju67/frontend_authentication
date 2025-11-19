import { useAuthStore } from "../../shared/store/useAuthStore";
import img from "../../assets/auth.svg";
import avatar from "../../assets/avatar.png";

function Home() {
  const { authUser } = useAuthStore();
  return (
    <div className="px-4">
      <div className="mx-auto mt-10 mb-4 flex max-w-[1450px] items-center gap-4">
        <img
          className="h-32 w-32 rounded-full object-cover"
          src={authUser?.image || avatar}
          alt=""
        />
        <div className="flex flex-col text-2xl sm:text-3xl md:text-5xl">
          <span className="">Welcome back!</span>
          <span className="text-[#6c63ff] capitalize">
            {authUser?.fullName}
          </span>
        </div>
      </div>
      <hr className="text-base-300 mb-4" />
      <div className="mx-auto mt-10 flex max-w-[1450px] flex-col items-center gap-10 md:flex-row">
        <div className="flex flex-1 flex-col gap-4">
          <h1 className="text-xl font-semibold sm:text-2xl md:text-3xl">
            Welcome <span className="capitalize">{authUser?.fullName}</span> to
            this protected page!
          </h1>
          <p>
            This section is part of my authentication practice project. The goal
            of this page is to demonstrate how secure routes work within an
            application. Only authenticated users are able to access this
            content.
          </p>
          <p>
            By logging in, you confirm your identity and gain access to
            restricted pages like this one. If you are seeing this message, it
            means you have successfully signed in. 🎉
          </p>
          <p>
            Feel free to explore the functionality, test the login and logout
            flow, and navigate through the application.
          </p>
          <p>Thank you for checking out this project!</p>
        </div>
        <div className="hidden flex-1 lg:block">
          <img src={img} alt="" />
        </div>
      </div>
    </div>
  );
}

export default Home;
