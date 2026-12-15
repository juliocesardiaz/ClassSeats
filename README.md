# ClassSeats

[**Open ClassSeats**](https://juliocdiaz.com/ClassSeats/) · [Classic View](https://juliocdiaz.com/ClassSeats/#classic) · [Projector View](https://juliocdiaz.com/ClassSeats/#projector)

ClassSeats makes a randomized seating chart for your class. Smaller classes sit near the board by default. You can group students in pairs or triples, lock a few desks, and reshuffle the rest.

![ClassSeats with Front first and Pairs selected. Ten sample students sit in three pairs in the front row and two in the middle. Two locked desks are highlighted in amber.](docs/classseats.png)

## Open the chart

Bookmark [juliocdiaz.com/ClassSeats](https://juliocdiaz.com/ClassSeats/) for the latest published version. The first time you open it, a sample class fills all 29 seats. Select **Randomize** to try a new arrangement.

You can also [download index.html](https://github.com/juliocesardiaz/ClassSeats/raw/refs/heads/main/index.html) and open it in a browser. The app uses an internet connection to load Tailwind CSS, Lucide icons, and the Inter font. There’s no installation or build step.

## Seat a smaller class

Choose **Front first** to fill the row nearest the board, then the middle, then the back. Choose **Anywhere** to use the whole room. Each change reshuffles unlocked seats immediately. If you reopen a chart saved before these options were added, select **Randomize** to apply the new defaults.

| Pod size | Students per pod | Room capacity |
| --- | --- | --- |
| **All desks** (default) | 3 or 4, depending on the pod | 29 |
| **Triples** | Up to 3 | 27 |
| **Pairs** | Up to 2 | 18 |

For example, with ten students, choose **Pairs** and **Front first** to get three pairs in the front row and two in the middle. With eleven, one student sits at the remaining middle pod. Faded desks are spares.

Locked desks stay in place. In **Pairs**, the app seats partners with locked students first, then fills the other pods in your chosen order. If a pod has three students locked in, unlock one before switching to pairs.

If the class exceeds the selected capacity, **Unassigned** lists the students who still need a seat. Switch to a larger pod size to make room without reloading the roster.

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

Loading a roster replaces the current chart, clears locks, and assigns seats using the current fill order and pod size.

## Adjust and share the chart

- **Swap seats** by clicking one desk and then another. Move a student to an empty desk if the destination pod has room.
- **Lock a desk** by double-clicking it or selecting the lock icon beside a student. **Randomize** preserves locked desks. You can still swap them manually.
- **Find a student** by searching for a name or pod label under **Seat Assignments**.
- **Print** opens the browser’s print dialog. **Export CSV** downloads one row per physical desk, including spares, with the full name and lock status. Unassigned students are omitted.

## Show the chart on a smartboard

Choose either display at the top of the chart. You can switch between them without leaving fullscreen, changing assignments, or revealing the full roster.

Each pod has a playing card. Students can find their name and match the card beside it to the one on the map. The ace, king, queen, and jack have their own illustrations. The numbered cards show the matching number of spades.

- [**Classic View**](https://juliocdiaz.com/ClassSeats/#classic) shows the original classroom floor plan. Students can use the doors, bookshelves, and smartboard to locate their desks. On wide screens, alphabetical lists beside the map pair each abbreviated name with its pod.
- [**Projector View**](https://juliocdiaz.com/ClassSeats/#projector) fills the screen with large names and color-coded rows. The front row is at the top. The pod labels and desk positions match Classic View.

![Projector View with all 29 sample students in blue, green, and purple rows. The front of the room is at the top.](docs/projector.png)

Tap two desks to swap students, or double-tap a desk to lock or unlock it. **Randomize** keeps locked students in place. The board shows first names and last initials, hides the roster and filename, and omits full-name tooltips.

If you open a direct link, tap the selected view to request fullscreen. If the browser blocks fullscreen, the chart fits the window. Leaving browser fullscreen keeps the chart visible. Select **Exit** to return to the editor, where full names are visible again.

## Adapt the floor plan to your classroom

I based the layout you see here on my own classroom. It has nine pods, a smartboard at the front, and bookshelves along the back wall. To use a different room, start with a rough sketch or a description of yours.

1. **Ask an image model for a floor plan.** Mark the teaching wall, count the desks in each group, and describe the aisles. Leave student names and faces out of the reference.
2. **Check the plan.** Count the desks again and make sure the board, doors, and aisles are in the right places. The location of the board determines which seats fill first.
3. **Give the plan to your coding agent** along with your copy of ClassSeats. Ask it to use the image as a background with clickable seats on top, or redraw the room in SVG so you can edit the furniture and walls later.

Here’s a prompt you can adapt for the image model.

> Draw a top-down floor plan of my classroom with the teaching wall at the top. There are three rows of three desk groups. From left to right, the front groups have 3, 4, and 4 desks. Every other group has 3 desks. Keep the aisles clear, put the teacher’s desk at the front left and the bookshelves along the back, and leave out people and names.

The [ClassSeats layout skill](.agents/skills/adapt-classseats-layout/SKILL.md) walks a coding agent through both approaches. In Codex, open your copy of the repository, attach the checked image, and try this request.

> Use `$adapt-classseats-layout` to redraw my attached classroom plan in SVG. Keep each seat clickable, fill from the board first, and check the capacity for all three pod sizes.

To keep the original artwork, replace “redraw my attached classroom plan in SVG” with “use my attached floor plan as the background and overlay the interactive seats.”

## Saving and privacy

The links open the layout using the data in that browser. They contain no roster or assignments. If you switch from a downloaded file to the website or use a different device, load the roster there once.

When browser storage is available, ClassSeats saves the roster, full names, assignments, locks, fill order, and pod size in the browser. On a shared device, select **Clear** when you finish. Keep roster files and exported charts out of this public repository.

To keep a copy before switching classes, print the chart or export it. Importing an exported CSV loads the names and generates a new seating arrangement.
