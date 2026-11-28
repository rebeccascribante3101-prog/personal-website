const streamlines = [
  "M-60 350 C120 350 170 355 205 324 C240 290 290 298 318 336 C352 382 397 376 450 355 C535 322 638 338 1060 325",
  "M-60 395 C120 395 170 405 206 373 C235 348 276 354 299 386 C326 423 340 453 391 445 C466 433 485 385 548 382 C650 378 717 434 1060 420",
  "M-60 445 C120 445 160 446 198 417 C226 395 263 400 284 429 C310 465 323 490 370 482 C435 471 455 430 512 425 C610 417 694 474 1060 465",
  "M-60 485 C110 485 155 485 195 465 C225 450 262 451 284 475 C308 501 330 516 372 510 C432 501 461 472 516 468 C626 460 712 511 1060 505",
  "M-60 515 C110 515 155 515 195 535 C225 550 262 549 284 525 C308 499 330 484 372 490 C432 499 461 528 516 532 C626 540 712 489 1060 495",
  "M-60 555 C120 555 160 554 198 583 C226 605 263 600 284 571 C310 535 323 510 370 518 C435 529 455 570 512 575 C610 583 694 526 1060 535",
  "M-60 605 C120 605 170 595 206 627 C235 652 276 646 299 614 C326 577 340 547 391 555 C466 567 485 615 548 618 C650 622 717 566 1060 580",
  "M-60 650 C120 650 170 645 205 676 C240 710 290 702 318 664 C352 618 397 624 450 645 C535 678 638 662 1060 675",
];

const vortexStreamlines = [
  "M338 456 C365 421 420 417 449 447 C479 478 461 518 428 518 C397 518 386 486 407 467 C428 448 451 466 440 486 C431 502 411 490 421 476 C428 466 440 473 434 482",
  "M350 546 C379 582 432 587 458 556 C484 525 462 486 431 489 C401 492 391 524 414 541 C436 558 458 537 446 518 C436 502 416 511 423 528 C428 540 443 533 437 522",
  "M558 456 C591 412 659 405 700 438 C744 474 730 531 690 535 C650 539 631 497 658 473 C685 449 714 472 698 498 C684 520 657 501 671 482 C681 469 699 479 689 492",
  "M582 560 C613 605 678 617 720 583 C763 548 751 491 713 484 C675 477 650 515 673 543 C696 571 728 549 713 523 C700 502 674 516 686 536 C695 551 713 539 703 526",
];

export function WaveEquationBackground() {
  return (
    <svg
      aria-hidden="true"
      className="streamline-background"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1000 1000"
    >
      <defs>
        <pattern
          height="10"
          id="streamline-cylinder-hatch"
          patternTransform="rotate(45)"
          patternUnits="userSpaceOnUse"
          width="10"
        >
          <path
            className="streamline-cylinder-hatch-line"
            d="M0 0 V10"
          />
        </pattern>
        <marker
          id="streamline-arrow"
          markerHeight="10"
          markerUnits="userSpaceOnUse"
          markerWidth="10"
          orient="auto"
          refX="8"
          refY="5"
          viewBox="0 0 10 10"
        >
          <path className="streamline-arrowhead" d="M0 1 L9 5 L0 9 Z" />
        </marker>
      </defs>

      <g className="streamline-field">
        {streamlines.map((path, index) => (
          <g
            className={`streamline${index % 2 === 1 ? " streamline-secondary" : ""}`}
            key={path}
          >
            <path
              className="streamline-track"
              d={path}
              markerEnd="url(#streamline-arrow)"
            />
            <path className="streamline-particle" d={path} />
          </g>
        ))}

        <circle
          className="streamline-cylinder"
          cx="245"
          cy="500"
          r="58"
        />
        <circle
          className="streamline-cylinder-hatch"
          cx="245"
          cy="500"
          r="52"
        />

        {vortexStreamlines.map((path) => (
          <g className="streamline-vortex" key={path}>
            <path
              className="streamline-track"
              d={path}
              markerEnd="url(#streamline-arrow)"
            />
            <path className="streamline-particle" d={path} />
          </g>
        ))}
      </g>
    </svg>
  );
}
