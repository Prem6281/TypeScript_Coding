function captalizewords(arr: string[]): string[] {

    let empty: string[] = [];

    for (let i = 0; i < arr.length; i++) {
        empty[i] = arr[i].toUpperCase();
    }

    return empty;
}

let words: string[] = ["prem", "chand", "surya"];

console.log(captalizewords(words));