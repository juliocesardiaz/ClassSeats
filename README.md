# ClassSeats

ClassSeats assigns students to 29 desks in nine groups. You can place a student near the board, lock that desk, and reshuffle the rest of the class.

![ClassSeats showing 29 sample students in nine desk groups, two locked seats highlighted in amber, and the roster alongside the floor plan](docs/classseats.png)

## Open the chart

[Download index.html](https://github.com/juliocesardiaz/ClassSeats/raw/refs/heads/main/index.html) and open it in a browser. The first time you open it, a sample class fills all 29 seats. Select **Randomize** to try a new arrangement.

The app runs in a single HTML file. It needs an internet connection to load Tailwind CSS, Lucide icons, and the Inter font. There’s no installation or build step.

## Use your roster

Select **Paste names**, replace the sample names with one student per line, and choose **Assign Seats**. You can also select **Upload CSV** or drop a CSV file onto the roster panel.

For a spreadsheet with separate name columns, use these headers.

```csv
First Name,Last Name
Maya,Rodriguez
Liam,Chen
Aisha,Patel
```

A single `Name` column also works. If you use last-name-first order, keep the comma inside quotes, as in `"Rodriguez, Maya"`. The desk label will read **Maya R.**

Loading a roster replaces the current chart, clears locks, and assigns seats immediately. If the class has more than 29 students, check **Unassigned** to see who still needs a seat.

## Adjust and share the chart

- **Swap seats** by clicking one desk and then another. Choose an empty desk as the second one to move a student there.
- **Lock a desk** by double-clicking it or selecting the lock icon beside a student. **Randomize** preserves locked desks. You can still swap them manually.
- **Find a student** by searching for a name or pod label under **Seat Assignments**.
- **Projector View** hides the sidebar. Hovering over a desk can still reveal the student’s full name.
- **Print** opens the browser’s print dialog. **Export CSV** downloads one row per desk, including the full name and lock status. Unassigned students are omitted.

## Saving and privacy

When browser storage is available, ClassSeats saves the current roster, including full names, seat assignments, and locks in the browser. On a shared device, select **Clear** when you finish. Keep roster files and exported charts out of this public repository.

To keep a copy before switching classes, print the chart or export it. Importing an exported CSV loads the names and generates a new seating arrangement.
