import {
  faBell,
  faHeart,
  faImage,
  faMessage,
  faUsers,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";
import signupbg from "../../assets/images/signup_hero.jpg";
import avatar from "../../assets/images/1_New1.jpg";

const features = [
  {
    icon: faMessage,
    title: "Real-time Chat",
    sub: "Instant messaging",
    color: "bg-green-500/30",
  },
  {
    icon: faBell,
    title: "Smart Alerts",
    sub: "Stay updated",
    color: "bg-blue-500/30",
  },
  {
    icon: faUsers,
    title: "Communities",
    sub: "Find your tribe",
    color: "bg-pink-500/30",
  },
  {
    icon: faImage,
    title: "Share Media",
    sub: "Photos & videos",
    color: "bg-green-500/30",
  },
];

const stats = [
  {
    icon: faUsers,
    value: "2M+",
    label: "Active users",
    color: "text-blue-300/70",
  },
  {
    icon: faHeart,
    value: "2M+",
    label: "Posts shared",
    color: "text-pink-500/50",
  },
  {
    icon: faMessage,
    value: "2M+",
    label: "Messages sent",
    color: "text-green-500/50",
  },
];

export default function AuthHero({ title, highlight, description }) {
  return (
    <section
      className="flex min-h-screen flex-col justify-between gap-10 bg-cover bg-center bg-no-repeat px-6 py-4 text-white"
      style={{
        backgroundImage: `linear-gradient(#1447e6cc,#1447e6cc), url(${signupbg})`,
      }}
    >
      <Link to="/" className="flex w-fit items-center gap-2">
        <span className="grid size-8 place-items-center rounded-md bg-white/20 text-xl font-bold">
          S
        </span>
        <h1 className="text-xl font-bold">Social Hub</h1>
      </Link>

      <div className="space-y-3">
        <div>
          <h2 className="text-2xl font-bold">{title}</h2>
          <h2 className="w-fit bg-linear-to-r from-cyan-300 to-cyan-100 bg-clip-text text-2xl font-bold text-transparent">
            {highlight}
          </h2>
          <p className="max-w-md pt-0.5 text-sm">{description}</p>
        </div>

        <ul className="grid gap-2 lg:grid-cols-2">
          {features.map((item) => (
            <li
              key={item.title}
              className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/20 px-2 py-1 backdrop-blur-sm"
            >
              <span
                className={`${item.color} grid size-8 place-items-center rounded-md`}
              >
                <FontAwesomeIcon icon={item.icon} />
              </span>
              <div>
                <span className="text-lg">{item.title}</span>
                <p className="text-sm">{item.sub}</p>
              </div>
            </li>
          ))}
        </ul>

        <ul className="flex items-center gap-4 text-sm">
          {stats.map((item) => (
            <li key={item.label}>
              <div className="space-x-2">
                <FontAwesomeIcon icon={item.icon} className={item.color} />
                <span>{item.value}</span>
              </div>
              <p>{item.label}</p>
            </li>
          ))}
        </ul>
      </div>

      <figure className="space-y-2 rounded-xl border border-white/30 bg-white/20 px-2 py-1 backdrop-blur-sm">
        <div>
          {[...Array(5)].map((_, i) => (
            <FontAwesomeIcon
              key={i}
              icon={faStar}
              className="text-sm text-amber-300"
            />
          ))}
        </div>
        <blockquote>
          <p className="text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea incidunt
            eos adipisci minima molestiae
          </p>
        </blockquote>
        <figcaption className="flex items-center gap-2">
          <img
            src={avatar}
            alt="Alex Johnson"
            className="size-10 rounded-full border object-cover"
          />
          <div>
            <h4 className="text-sm">Alex Johnson</h4>
            <span className="text-sm">Product designer</span>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
