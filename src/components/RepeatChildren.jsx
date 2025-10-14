/**
 * @typedef {Object} RepeatChildrenProps
 * @property {React.ReactNode} children
 * @property {number} [count=1]
 * @param {RepeatChildrenProps & React.HTMLProps<HTMLDivElement>} props
 * @returns {JSX.Element[]}
 */
const RepeatChildren = ({ children, count = 1, ...props }) => {
  return Array.from({ length: count }).map((_, index) => (
    <div key={index} {...props}>
      {children}
    </div>
  ));
};

export default RepeatChildren;
