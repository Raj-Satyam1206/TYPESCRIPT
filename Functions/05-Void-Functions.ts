/*
===========================================================
                VOID FUNCTIONS
===========================================================

Some functions don't return anything.

They only perform an action.

Their return type is

void

*/

function printMessage(msg: string): void {
  console.log(msg);
}

printMessage("Hello");

function saveData(): void {
  console.log("Saving...");
}

saveData();

/*

void means

"No value is returned."

*/
