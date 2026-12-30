function message(
  msg: string,
  callback: (...nums: number[]) => number[] | string
) {
  const result = callback(10, 20, 30, 40);

  return `${msg}: ${result}`;
}

function marks(...nums: number[]): number[] {
  return nums;
}

console.log(message("Print the marks", marks));