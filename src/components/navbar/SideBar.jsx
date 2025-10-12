import React from "react";
import { Link, NavLink } from "react-router";

const SideBar = () => {
  const links = [
    {
      icon: "fa-solid fa-comments",
      title: "الاصناف",
      role: ["admin", "user"],
    },
    {
      icon: "fa-solid fa-comments",
      title: "المنتجات",
      role: ["admin", "user"],
    },
  ];

  const pagesLinks = links?.map((link, i) => {
    return (
      <div title={link.title} key={i} className="links">
        <div className="center">
          <i className={link.icon}></i>
          <h1 className="flex-1">{link.title}</h1>
          <i className="arrow fa-solid fa-chevron-right"></i>
          {link.element}
        </div>
        <article>
          {link?.children?.map((e, i) => (
            <NavLink className="center between" key={i} to={e.path}>
              <span>{e.title}</span>
              {e.element}
            </NavLink>
          ))}
        </article>
      </div>
    );
  });

  return (
    <>
      <aside className={`${false ? "closed" : ""}`}>
        <article className="between">
          <Link className="center">
            <i className="fa-solid fa-box-archive"></i>
            <h1>archive</h1>
          </Link>
          <i className="fa-solid fa-bars-staggered"></i>
        </article>

        <div className="flex-direction flex between gap-20">
          <div className="flex-direction flex gap-10">{pagesLinks}</div>
        </div>
      </aside>
    </>
  );
};

export default SideBar;
