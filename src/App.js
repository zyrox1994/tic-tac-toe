import "./App.css";
import { useEffect, useState } from "react";

function App() {
	const [player, updatePlayer] = useState("p1");
  const [clickedRow, updateClickedRow ] = useState(null);
  const [clickedCol, updateClickedCol] = useState(null);
	const [boxes, udpateBoxes] = useState({
		0: {
			0: "",
			1: "",
			2: "",
		},
		1: {
			0: "",
			1: "",
			2: "",
		},
		2: {
			0: "",
			1: "",
			2: "",
		},
	});

	const handleClick = (row, col) => {
		udpateBoxes({
			...boxes,
			[row]: {
				...boxes[row],
				[col]: player === "p1" ? "check" : "cross",
			},
		});
    updateClickedRow(row);
    updateClickedCol(col);

		player === "p1" ? updatePlayer("p2") : updatePlayer("p1");
	};

	useEffect(() => {
    if (clickedRow === null) return;

    if (
			(boxes[clickedRow][0] === boxes[clickedRow][1] && boxes[clickedRow][1] === boxes[clickedRow][2] && boxes[clickedRow][0] !== "") ||
			(boxes[0][clickedCol] === boxes[1][clickedCol] && boxes[1][clickedCol] === boxes[2][clickedCol] && boxes[0][clickedCol] !== "") ||
			(boxes[0][0] === boxes[1][1] && boxes[1][1] === boxes[2][2] && boxes[0][0] !== "") ||
			(boxes[0][2] === boxes[1][1] && boxes[1][1] === boxes[2][0] && boxes[0][2] !== "")
		) {
			alert(`${player === "p1" ? "Player 2" : "Player 1"} wins!`);
		}
  }, [clickedRow, clickedCol]);


	return (
		<div className="flex-column">
			<div id="row" className="">
				{Object.keys(boxes).map((rowValue) => {
					return (
						<div className="">
							{Object.keys(boxes[rowValue]).map((colValue) => {
								return (
									<div
										onClick={() => handleClick(rowValue, colValue)}
										className="box"
									>
										{boxes[rowValue][colValue] === "check" ? "O" : boxes[rowValue][colValue] === "cross" ? "X" : ""}
									</div>
								);
							})}
						</div>
					);
				})}
			</div>
		</div>
	);
}

export default App;
