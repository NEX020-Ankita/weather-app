import React from "react";

type ContainerProps = React.HTMLProps<HTMLDivElement>;

export default function Container(
  props: ContainerProps
) {
  return (
    <>
      <div
        {...props}
        className="w-full bg-yellow-300 border rounded-3xl py-16 shadow-sm max-w-7xl px-3 mx-auto"
      ></div>
      <div
        className="w-full bg-blue-300 border rounded-3xl py-16 shadow-sm max-w-7xl px-3 mx-auto"
      ></div>
      <div
        className="w-full bg-blue-200 border rounded-3xl py-16 shadow-sm max-w-7xl px-3 mx-auto"
      ></div>
    </>
  );
}
