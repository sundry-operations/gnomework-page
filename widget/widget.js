// Gnomework: the household's day at a glance, with the Head Gnome. It shows the person's own Google Calendar, and holds nothing of anyone's.
// PAGE: the address of this person's own Gnomework page. "Open Gnomework" goes there. Empty: no button.
const PAGE = "";
// HOLIDAYS: the ones this household celebrates, by the keys in DATES below.
const HOLIDAYS = ["newyear", "valentine", "stpatrick", "easter", "juneteenth", "july4", "halloween", "thanksgiving", "christmas"];
// LEAVE_OUT: names of calendars that stay off this widget, such as a work calendar. Empty: all of them show.
const LEAVE_OUT = [];
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o, hidden: undefined })),
    quiet: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ink, { height: 32, padding: { horizontal: 12 }, border: { color: { color: ink, opacity: 0.2 }, width: 1 }, ...o, hidden: undefined })),
    round: (icon, label, action, args, o) => Button({ action, args, hidden: o?.hidden }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o, hidden: undefined })),
    tile: (name, o = {}) => Icon(name, { font: 20, color: accent, width: 36, height: 36, background: well, cornerRadius: 12, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    pair: (title, line, font = 15, o = {}) => VStack({ align: "leading", spacing: font > 13 ? 6 : 4, maxWidth: "infinity", frameAlign: "leading" }, t(title, font, "semibold", o), line ? t(line, font, "regular", { color: gray, ...o }) : null),
    chip: (value, font = 15, o = {}) => t(value, font, "bold", { color: ground, background: accent, cornerRadius: 10, height: 36, padding: { horizontal: 8 }, ...o }),
    box: (o, ...kids) => VStack({ align: "leading", spacing: 6, padding: 12, background: well, cornerRadius: 16, ...o }, kids),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const FACE = `755F50 293 363 196 355 140 460 216 527 207 522 199 517 190 512 163 555 195 613 245 615 222 675 283 714 337 706 347 735 364 744 394 748 416 762 449 775 474 760 482 755 487 745 496 745 510 744 520 753 532 756 554 762 581 753 603 746 619 629 613 509 612 390 500 362 407 346 293 363
B18D79 284 376 181 333 156 492 223 514 205 454 226 403 284 376,294 401 224 388 222 498 284 514 267 473 275 440 294 401,183 532 212 587 260 558 305 539 275 632 196 636 183 532,294 578 217 600 243 660 294 695 281 654 283 619 294 578,326 603 279 625 300 674 337 695 335 681 331 661 337 647 343 635 362 640 351 622 345 613 335 608 326 603,348 706 390 706 425 724 454 755 409 760 363 753 348 706,411 699 472 746 489 697 525 752 470 774 430 754 411 699
DCC5B8 252 379 201 392 195 438 209 482 214 442 228 412 252 379,199 543 228 572 252 562 287 548 260 593 212 603 199 543,280 592 249 619 254 658 287 681 277 650 275 624 280 592
E38A50 598 700 602 742 599 779 585 819 609 893 688 932 762 929 842 896 848 842 791 780 788 757 785 733 782 709 720 706 659 703 598 700
C2642E 598 709 668 760 709 765 782 716 796 776 733 797 683 789 658 784 634 773 612 762 607 745 602 727 598 709
EDA21C 351 1000 397 901 458 867 489 1000 443 1000 397 1000 351 1000,950 894 967 902 983 910 1000 918 1000 931 1000 944 1000 957 989 957 979 957 968 957 962 936 956 915 950 894
57591F 402 926 434 871 507 862 564 848 630 878 696 909 762 940 762 960 762 980 762 1000 670 1000 578 1000 486 1000 476 956 459 886 402 926,881 858 936 869 957 898 972 950 943 956 915 961 887 966 885 930 883 894 881 858
EDA21C 638 1000 670 953 710 929 762 908 813 924 839 948 851 1000 780 1000 709 1000 638 1000
8C451E 807 968 867 942 936 938 1000 929 1000 953 1000 976 1000 1000 936 1000 871 1000 807 1000 807 989 807 979 807 968
F6E0BC 603 787 485 842 551 973 664 979 714 982 741 963 762 918 711 899 618 879 603 819 603 809 603 798 603 787,782 785 904 807 946 966 835 960 803 958 782 942 762 918 821 877 833 842 782 785
777124 585 862 621 889 679 922 713 938 683 916 626 881 585 862,592 853 581 870 591 886 606 892 615 878 612 859 592 853,573 885 580 902 599 907 613 901 607 887 590 877 573 885,645 885 635 903 646 920 661 926 669 911 665 891 645 885,635 947 653 956 672 946 681 933 666 926 645 929 635 947,805 929 824 905 845 864 855 840 839 861 816 900 805 929,848 840 837 856 845 872 858 879 866 867 864 848 848 840,879 901 867 887 850 891 840 902 851 913 868 915 879 901,819 890 808 903 814 916 826 922 835 912 835 897 819 890,862 927 852 914 834 913 823 920 831 931 848 937 862 927
F0965A 324 605 441 538 503 602 567 695 518 784 364 644 324 605,895 518 913 486 938 476 973 472 995 503 923 627 887 638 889 598 892 558 895 518,621 310 665 255 758 249 806 301 849 348 859 402 875 461 879 478 888 493 892 511 908 580 902 681 830 719 790 740 744 746 699 745 596 741 558 693 544 596 540 569 534 541 539 514 545 477 561 444 574 409 587 375 597 339 621 310
C2642E 342 612 361 609 381 606 400 608 411 609 492 632 496 640 504 659 494 681 486 699 422 684 456 668 436 645 416 622 371 617 342 612,968 486 940 499 922 514 910 543 920 551 930 559 940 567 949 540 959 513 968 486,663 312 619 369 564 414 553 488 576 420 592 439 628 397 647 374 655 340 663 312
755F50 716 284 694 290 669 297 652 316 639 330 645 353 636 369 612 411 549 444 546 492 543 545 575 611 570 638 561 678 522 691 513 725 511 734 511 746 515 755 525 772 576 804 540 828 528 836 512 830 500 826 571 802 476 770 476 722 475 664 587 647 493 578 445 581 397 582 349 582 322 514 328 490 363 425 445 274 559 263 716 284,702 284 790 250 869 282 883 379 954 390 969 436 922 489 923 460 915 442 887 433 862 543 959 549 968 624 974 675 934 672 910 699 890 721 909 746 933 748 911 762 879 770 876 734 870 687 932 674 933 640 934 614 890 563 879 537 830 420 847 322 702 284
B18D79 681 287 565 290 490 336 418 426 463 471 533 486 584 437 605 417 662 318 681 287,394 454 444 509 506 499 560 454 560 471 561 491 551 506 526 540 386 530 375 490 372 477 386 463 394 454,365 518 423 560 494 574 539 507 544 521 553 541 546 556 523 599 370 594 357 546 355 537 361 526 365 518,532 525 555 562 589 620 558 663 541 688 509 691 507 726 504 774 561 774 535 823 532 758 477 765 477 725 478 690 519 675 533 646 550 613 537 559 532 525,759 291 880 300 823 342 869 379 884 391 905 389 922 399 958 420 951 461 922 482 937 397 870 452 837 418 819 401 822 373 811 352 799 328 778 309 759 291,894 532 902 549 911 568 926 582 941 596 969 593 970 621 970 683 875 677 901 734 887 730 872 727 877 709 882 696 892 686 901 676 910 664 926 651 931 637 940 612 905 554 894 532
DCC5B8 681 291 577 292 528 338 465 415 562 480 638 366 681 291,411 468 464 505 493 491 546 465 544 550 447 506 411 468,550 560 586 632 550 664 500 716 490 643 567 692 550 560,780 301 803 309 835 318 845 342 849 351 850 362 856 370 870 387 892 398 911 408 857 417 854 406 828 365 814 342 796 322 780 301,922 582 1000 612 951 657 904 688 940 655 942 625 922 582
777124 50 498 40 524 76 518 84 499 95 476 81 441 75 417 70 395 62 374 60 351 56 270 106 186 157 127 251 20 357 0 489 43 549 67 602 102 647 149 703 147 732 167 757 216 842 244 895 286 887 381 850 295 801 275 709 278 667 280 627 284 588 300 489 340 339 473 349 590 307 572 308 538 314 496 291 460 284 430 293 388 280 373 275 360 280 340 253 326 234 323 209 343 150 390 172 449 142 507 132 526 111 544 90 551 53 564 0 521 21 480 37 463 70 487 50 498
4E4815 280 340 205 300 163 389 156 452 91 411 155 255 207 259 224 260 267 324 280 340,394 83 306 170 272 219 284 348 212 285 252 184 315 129 338 108 366 96 394 83,647 149 616 145 585 141 554 147 431 170 351 288 293 388 244 261 398 162 506 143 553 135 600 142 647 149,757 216 726 206 695 196 662 197 544 198 424 294 362 387 340 421 327 459 314 496 244 413 315 359 383 304 504 207 608 158 757 216,881 348 838 233 757 249 652 270 538 293 397 379 358 495 348 525 349 558 349 590 320 508 378 436 438 384 528 306 708 232 824 295 847 307 864 328 881 348
332B0A 277 337 206 310 176 363 163 426 159 407 155 388 159 369 162 354 199 278 216 280 219 281 264 328 277 337,379 110 318 175 287 224 287 316 225 229 310 154 379 110,585 152 443 169 374 241 305 362 317 206 449 160 585 152,621 209 469 244 389 316 326 457 323 438 319 417 325 398 343 335 444 256 503 234 540 219 581 214 621 209
8A8630 259 74 162 135 124 200 103 312 82 194 147 107 259 74,532 82 470 50 409 42 348 78 401 0 471 23 532 82,723 177 653 152 589 170 525 206 576 163 673 107 723 177,801 259 699 200 628 226 532 284 551 263 570 242 594 228 661 190 752 201 801 259
EF834E 580 597 575 559 670 545 675 584 680 622 586 635 580 597,826 521 831 492 880 501 875 530 870 559 821 550 826 521
FBEADB 590 545 594 520 608 502 631 494 642 490 653 490 663 496 673 503 678 514 684 523 655 543 624 549 590 545,773 496 772 488 771 480 773 472 777 454 802 421 823 439 829 443 831 451 833 457 839 479 824 480 808 485 797 489 785 493 773 496
4A2212 633 516 633 484 677 484 677 516 677 547 633 547 633 516,795 464 791 434 828 428 832 458 836 488 799 494 795 464
1C0F0A 646 516 646 499 669 499 669 516 669 533 646 533 646 516,806 463 803 446 824 443 826 459 829 476 809 479 806 463,576 543 597 531 586 519 598 505 614 487 650 476 670 494 679 502 682 513 685 523 679 515 674 507 666 501 646 487 617 497 603 515 597 524 594 534 591 545 586 544 581 543 576 543,571 526 583 530 590 525 598 514 596 520 594 526 593 532 586 530 578 528 571 526,585 507 594 516 603 507 611 500 606 506 602 512 598 518 593 515 589 511 585 507,772 496 768 487 764 478 765 468 767 431 812 408 838 445 827 438 819 437 806 439 775 444 775 470 776 496 775 496 773 496 772 496,819 429 823 439 829 437 834 428 834 435 834 441 834 448 829 441 824 435 819 429
FFFFFF 633 510 633 503 645 503 645 510 645 516 633 516 633 510,795 455 795 450 806 450 806 455 806 460 795 460 795 455
5E2F18 555 497 553 488 552 479 553 470 557 446 578 423 599 413 611 408 646 401 657 412 661 416 661 424 662 430 614 425 563 445 555 497,742 400 721 374 728 358 760 350 770 347 782 344 792 347 812 352 820 373 826 390 810 371 782 352 760 375 753 383 750 393 742 400
C2642E 723 565 723 536 796 490 811 530 828 574 723 609 723 565,594 501 619 466 657 461 682 499 657 469 621 475 594 501,763 470 764 458 764 446 769 436 775 423 794 407 810 412 816 414 820 419 823 423 788 411 771 439 763 470,604 582 604 579 609 579 609 582 609 584 604 584 604 582,622 574 622 572 626 572 626 574 626 577 622 577 622 574,638 585 638 582 642 582 642 585 642 588 638 588 638 585,622 596 622 593 626 593 626 596 626 599 622 599 622 596,743 500 743 497 747 497 747 500 747 503 743 503 743 500,755 509 755 506 759 506 759 509 759 512 755 512 755 509,837 514 837 511 841 511 841 514 841 517 837 517 837 514,851 523 851 520 855 520 855 523 855 526 851 526 851 523,840 532 840 529 844 529 844 532 844 535 840 535 840 532
EE8A54 727 562 728 539 792 492 807 531 822 569 725 600 727 562
F6AE7E 768 536 766 530 786 522 788 529 791 536 771 543 768 536
6E2813 749 572 748 566 772 562 773 567 774 573 750 577 749 572,793 565 793 555 797 552 806 550 806 559 801 563 793 565
CB5A38 691 623 711 630 729 634 746 622 753 617 758 612 766 609 773 607 779 611 786 610 803 607 819 594 833 584 832 608 825 624 803 636 764 659 727 645 691 623
5A1C10 679 620 693 616 703 628 716 628 768 628 806 617 838 577 835 585 832 595 826 602 804 627 748 637 716 632 703 631 691 626 679 620`;
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));

// The Head Gnome, drawn over the approved picture in few shapes and few curves, so that she is light. A row of FACE is a color and its shapes: a start point, then six numbers per curve, in thousandths of the width.
// Each shape gets a frame of its own size. The Home Screen has little memory, and dozens of layers as large as the whole picture are too many for it.
// A shape that ends near the edge of the picture gets a frame up to that edge, a hair less, so that rounding never carries it over.
const pt = z => Math.round(z * 100) / 100;
const GNOME = FACE.split("\n").map(row => { const at = row.indexOf(" "), shapes = row.slice(at + 1).split(",").map(s => s.split(" ").map(Number)), all = shapes.flat(), d = [];
  const X = all.filter((_, i) => i % 2 === 0), Y = all.filter((_, i) => i % 2), x = Math.min(...X), y = Math.min(...Y), edge = z => z > 920 ? 1000 : z, w = edge(Math.max(...X)) - x, h = edge(Math.max(...Y)) - y;
  const fit = v => v.map((z, i) => { const span = i % 2 ? h : w, k = span > 260 ? 1000 : 100; return Math.round((z - (i % 2 ? y : x)) / span * k) / k; });
  for (const v of shapes) { d.push(["M", ...fit(v.slice(0, 2))]); for (let i = 2; i < v.length; i += 6) d.push(["C", ...fit(v.slice(i, i + 6))]); d.push(["Z"]); }
  return { d, fill: "#" + row.slice(0, at), x, y, w, h }; });
const gnome = size => ZStack({ align: "topLeading", frameAlign: "topLeading", width: size, height: size, label: "The Head Gnome" }, GNOME.map(p => Path({ d: p.d, fill: p.fill, width: pt(p.w * size / 1000) - (p.x + p.w === 1000 ? 0.25 : 0), height: pt(p.h * size / 1000) - (p.y + p.h === 1000 ? 0.25 : 0), offset: { x: pt(p.x * size / 1000), y: pt(p.y * size / 1000) } })));

// PAGE is where a tap goes that is not on a day, an event, a mail or a button. Where nothing takes a tap, the iPhone opens the page of the widget itself.
const home = (node, to = PAGE) => (to ? Link(to, node) : node);
const door = (align, padding, width, height, to = PAGE) => (to ? VStack({ ...FULL, frameAlign: align, padding }, Link(to, Rectangle({ width, height, fill: "clear", label: "Open Gnomework" }))) : null);
// All of a picture with no rows to tap takes the tap, but the corner at the top right, where the page arrows or the refresh button are.
const doors = (W, H, to = PAGE, top = W > 162 ? 64 : 60) => [door("topLeading", { top: 8, leading: 8 }, W - 86, top - 24, to), door("bottomLeading", { bottom: 8, leading: 8 }, W - 16, H - top, to)];
const mat = (w, h, top, node, to = PAGE) => VStack({ padding: { top: 8, leading: 16 } }, home(VStack({ width: w - 32, height: h - 16, frameAlign: "topLeading", padding: { top: top - 8, leading: 4 } }, node), to));

// How many days of events show. It is no setting on purpose: a wrong value on the iPhone would hide events without a word.
const DAYS = 7;
const { well, ink, ground, t, second, round, root: base } = system({ ground: { light: "#EAF0EB", dark: "#1E2A21" }, well: { light: "#CFDDD1", dark: "#2E4033" }, ink: { light: "#2F4231", dark: "#EEF3EE" }, gray: { light: "#2F4231CC", dark: "#EEF3EEB3" } });
// The holidays, with the names and dates of the Gnomework page: key, name, how many days, first day in the year y. HOLIDAYS picks which ones show.
const easter = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - (b >> 2) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * (c >> 2) - h - (c % 4)) % 7, p = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114; return dayAt(y, Math.floor(p / 31), (p % 31) + 1); };
const on = (month, day) => y => [dayAt(y, month, day)], moves = table => y => (table[y] || "").split(" ").filter(Boolean).map(x => dayAt(y, ...x.split("-").map(Number)));
const DATES = [["newyear", "New Year's", 1, on(1, 1)], ["lunar", "Lunar New Year", 1, moves({ 2027: "2-6", 2028: "1-26", 2029: "2-13", 2030: "2-2" })], ["mardigras", "Mardi Gras", 1, y => [easter(y) - 47]], ["valentine", "Valentine's Day", 1, on(2, 14)], ["stpatrick", "St. Patrick's Day", 1, on(3, 17)],
  ["eid", "Eid", 1, moves({ 2027: "3-9 5-16", 2028: "2-26 5-5", 2029: "2-14 4-24", 2030: "2-4 4-13" })], ["easter", "Easter", 1, y => [easter(y)]], ["juneteenth", "Juneteenth", 1, on(6, 19)], ["july4", "July 4th", 1, on(7, 4)], ["diwali", "Diwali", 1, moves({ 2027: "10-29", 2028: "10-17", 2029: "11-5", 2030: "10-26", 2031: "11-14", 2032: "11-2" })], ["halloween", "Halloween", 1, on(10, 31)],
  ["muertos", "D\u00EDa de los Muertos", 2, on(11, 1)], ["thanksgiving", "Thanksgiving", 1, y => [dayAt(y, 11, 22 + ((11 - new Date(Date.UTC(y, 10, 1)).getUTCDay()) % 7))]], ["hanukkah", "Hanukkah", 8, moves({ 2026: "12-4", 2027: "12-24", 2028: "12-12", 2029: "12-1", 2030: "12-20", 2031: "12-9", 2032: "11-27" })], ["christmas", "Christmas", 1, on(12, 25)], ["kwanzaa", "Kwanzaa", 7, on(12, 26)]];
const holidays = today => { const y = new Date(today * DAY).getUTCFullYear(); return DATES.filter(d => HOLIDAYS.includes(d[0])).flatMap(([, name, long, first]) => [y - 1, y, y + 1].flatMap(first).filter(a => a + long > today).map(a => ({ t: name, holiday: true, all: true, a, b: a + long, u: "", day: Math.max(today, a) }))).sort((p, q) => p.day - q.day); };
const EVERY = 30, LATE = (EVERY - 1) * 60000, HOUR = 3600000, LEFT = { maxWidth: "infinity", frameAlign: "leading" }, P = { privacy: true };
// calendar.google.com opens the Google Calendar app at that event or that day, and the website where there is no app.
const CALENDAR = "https://calendar.google.com/calendar/", safe = u => { const m = /^https:\/\/(?:www|calendar)\.google\.com\/calendar\/event\?eid=([\w-]+)/.exec(u); return m ? CALENDAR + "event?eid=" + m[1] : ""; };
const dayLink = day => CALENDAR + "r/day/" + new Date(day * DAY).toISOString().slice(0, 10).split("-").map(Number).join("/");
// With no event Google leaves the list out. Another shape is a failure. An event with no title says nothing, so it stays out.
const rowsOf = d => { if (d && d.timeZone && d.events === undefined && !d.nextPageToken) return [];
  if (!d || !Array.isArray(d.events)) throw new Error("list_events gave another shape");
  return d.events.filter(e => e && e.summary && e.status !== "cancelled" && !/^(focus_?time|working_?location)$/i.test(e.eventType || "") && !e.attendees?.some?.(p => p?.self && p.responseStatus === "declined"))
    .map(e => { const all = !!e.start?.date; return { t: String(e.summary).trim(), all, a: all ? dayOf(e.start.date) : Date.parse(e.start?.dateTime), b: all ? dayOf(e.end?.date ?? e.start.date) : Date.parse(e.end?.dateTime), u: safe(e.htmlLink) }; }).filter(e => (e.all ? e.a >= 0 : e.b > e.a)); };
// What is still to come, in the order of the days: the timed ones first, then what lasts the whole day.
// The next 3 holidays come along, however far off. One that the calendar names itself on that day shows once.
const soon = (ctx, today) => holidays(today).filter(h => !ctx.state.events.some(e => e.t.toLowerCase().includes(h.t.toLowerCase().replace(/'s day$/, "")) && (e.all ? e.a : dayOf(e.a, ctx.timeZone)) === h.a)).slice(0, 3);
// A calendar that did not answer is named as a row of its own, so that a gap never looks like a free day.
const missing = ({ state: { missed: n } }, today) => (n ? [{ t: n + (n === 1 ? " calendar" : " calendars") + " not read", holiday: true, note: true, all: false, a: 0, b: 0, u: "", day: today }] : []);
const ahead = ctx => { const now = ctx.now, today = dayOf(now, ctx.timeZone);
  return ctx.state.events.map(e => ({ ...e, day: Math.max(today, e.all ? e.a : dayOf(e.a, ctx.timeZone)) })).filter(e => (e.all ? Math.max(e.b, e.a + 1) > today : e.b > now) && e.day < today + DAYS)
    .concat(soon(ctx, today), missing(ctx, today)).sort((x, y) => x.day - y.day || x.all - y.all || x.a - y.a); };
const failed = ctx => !!ctx.loadError && ctx.now - ctx.state.at > LATE;
const whenOf = (ctx, e) => { const today = dayOf(ctx.now, ctx.timeZone), off = e.day - today, clock = formatOf(ctx.locale, { hour: "numeric", minute: "2-digit", hour12: ctx.units.hours === 12, timeZone: ctx.timeZone });
  const on = !e.all && e.a <= ctx.now, day = off === 0 ? "" : off < 7 ? sayDay(e.day, ctx.locale, { weekday: "short" }) : sayDay(e.day, ctx.locale, { month: "short", day: "numeric" });
  if (e.note) return { on: false, day: "", time: "Try later", end: "" };
  if (e.holiday) return { on: false, day: off === 0 ? "Today" : off === 1 ? "Tomorrow" : (off < 7 ? day : sayDay(e.day, ctx.locale, { month: "short", day: "numeric" })), time: off > 1 ? "in " + off + " days" : "", end: "" };
  return { on, day, time: e.all ? "All day" : on ? "Now" : clock.format(new Date(e.a)), end: e.all ? "" : clock.format(new Date(e.b)) }; };

widget = {
  layout: 2,
  initialState: { events: [], at: 0, missed: 0, read: 0, found: 0, dawn: 0 }, refreshMinutes: EVERY,
  leftOut: { small: ["refresh"], medium: ["refresh"] },
  async load(ctx) {
    // Each calendar of the household, as the Gnomework page reads them: 1 call for the list, 7 at most for the events.
    const list = (await connector.call("list_calendars", {})).data;
    if (!list || !Array.isArray(list.calendars)) throw new Error("list_calendars gave another shape");
    const off = LEAVE_OUT.map(x => x.trim().toLowerCase()), ids = list.calendars.filter(c => !off.includes(String(c?.summary || "").trim().toLowerCase())).map(c => String(c?.id || "")).filter(id => id && !/#holiday@|group\.v\.calendar/.test(id)).slice(0, 7);
    const today = dayOf(ctx.now, ctx.timeZone), at = day => new Date(day * DAY).toISOString().slice(0, 10) + "T00:00:00";
    // One after the other: the iPhone gets no 2 questions of the same tool at once. None starts after 12 s, and one that did not answer is counted as missed.
    const got = [], from = Date.now();
    for (const calendarId of ids.length ? ids : ["primary"]) { try { if (Date.now() - from > 12000) throw new Error("no time left");
      const { data } = await connector.call("list_events", { calendarId, startTime: at(today), endTime: at(today + 14), timeZone: ctx.timeZone, orderBy: "startTime", pageSize: 25 }); got.push({ value: rowsOf(data), found: data.events?.length ?? 0 }); } catch (reason) { got.push({ reason }); } }
    if (got.every(r => r.reason)) throw got[0].reason;
    const seen = new Set(), all = got.flatMap(r => r.value || []).filter(e => { const key = e.t.toLowerCase() + e.a; return !seen.has(key) && seen.add(key); });   // 1 event in 2 calendars shows once
    ctx.state.events = all.sort((x, y) => (x.all ? x.a * DAY : x.a) - (y.all ? y.a * DAY : y.a)).slice(0, 30); ctx.state.at = ctx.now; ctx.state.missed = got.filter(r => r.reason).length; ctx.state.read = got.length - ctx.state.missed; ctx.state.found = got.reduce((n, r) => n + (r.found ?? 0), 0);
  },
  // 1 picture ahead, for midnight, and no more. Each one holds the whole gnome: with 4 ahead, a calendar with events in it stayed gray on a real Home Screen (it did load in the app). The reload each half hour does the rest.
  // One picture ahead, for the new day. It leaves her out: two of her in one go are too much for the Home Screen. The next refresh brings her back.
  // A tap on that picture keeps its state. So the state holds the moment of the picture, never a plain yes or no: that one stayed on, and she was gone all day.
  timeline(ctx) { const at = new Date(ctx.now).setHours(24, 0, 1); return [{ at, state: { dawn: at } }]; },
  relevantNow(ctx) { return ctx.state.events.some(e => !e.all && ctx.now >= e.a - HOUR / 2 && ctx.now < e.a); },
  actions: { async refresh(ctx) { await widget.load(ctx); } },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.family, s = ctx.state, today = dayOf(ctx.now, ctx.timeZone), rows = ahead(ctx), small = f === "small", medium = f === "medium", wide = f === "extraWide", xl = f === "extraLarge";
    const root = { ...base, fullBleed: true, padding: 0, align: "topLeading", design: "rounded" }, say = o => sayDay(today, ctx.locale, o), short = say({ weekday: "short" }) + " " + say({ day: "numeric" });
    const face = size => (ctx.now === s.dawn ? Rectangle({ width: size, height: size, fill: "clear" }) : gnome(size));
    const at = (align, o, ...kids) => VStack({ ...FULL, frameAlign: align, ...o }, kids);
    const her = size => at("bottomTrailing", {}, face(size));
    const again = at("topTrailing", { padding: { top: 16, trailing: 20 } }, round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }));
    const mine = rows.filter(e => e.day === today && !e.holiday).length;
    // The next 7 days: the date of each, today filled, and a dot under a day that has something. A tap opens that day in Google Calendar.
    const week = HStack({ spacing: 0, height: 74, maxWidth: "infinity" }, Array.from({ length: 7 }, (_, i) => { const n = rows.filter(e => !e.note && e.day === today + i).length;
      return Link(dayLink(today + i), VStack({ spacing: 5, maxWidth: "infinity" }, t(sayDay(today + i, ctx.locale, { weekday: "short" }), 13, i ? "regular" : "bold"),
        ZStack({ width: 34, height: 34, background: i ? well : ink, clip: "circle" }, t(sayDay(today + i, ctx.locale, { day: "numeric" }), 15, i ? "semibold" : "bold", { color: i ? ink : ground })), Circle({ width: 6, height: 6, fill: ink, hidden: !n, label: "Something on" }))); }));
    const free = failed(ctx) ? "Not loaded" : !s.at ? "One moment" : s.missed ? "Some missing" : !s.found ? "No events found" : "Free today";
    if (!rows.length) { const [big, note] = failed(ctx) ? ["No calendar", "Not loaded"] : !s.at ? ["Hello", "One moment"] : [s.found ? "All clear" : "No events", "Next " + DAYS + " days"];
      const size = small ? 70 : medium ? 122 : f === "large" ? 160 : wide ? 300 : 280;
      return ZStack(root, her(size), at("topLeading", { align: "leading", spacing: 6, padding: 20 }, second(small ? short : say({ weekday: "long", month: "short", day: "numeric" })), t(big, small ? 20 : medium ? 28 : 34, "bold", { accentable: true, width: small ? 122 : medium ? 182 : 250, frameAlign: "leading", minScale: 0.75 }), second(note),
        small || medium || !s.at || failed(ctx) ? null : VStack({ padding: { top: wide ? 30 : 10 }, width: wide ? 380 : W - 40 }, week)), small || medium ? null : again, small || medium ? doors(W, H, PAGE || dayLink(today)) : door("bottomTrailing", { bottom: 8, trailing: 8 }, size, size - 8, PAGE || dayLink(today))); }
    const line = (e, size) => { const w = whenOf(ctx, e); return second(w.on ? "Now \u00B7 to " + w.end : (w.day ? w.day + (w.time ? " \u00B7 " : "") : "") + (e.holiday ? w.time : w.day && e.all ? "all day" : w.time), size, e.holiday ? {} : P); };
    const tap = (e, node) => (e.note ? node : Link(e.u || dayLink(e.day), node));
    if (small) return ZStack(root, her(72), List({ id: "day", spacing: 0, padding: { top: 12, horizontal: 20, bottom: 16 } }, Header({ height: 32 }, t(short, 15, "semibold", { ...LEFT, minScale: 0.85 })),
      rows.map(e => { const w = whenOf(ctx, e); return VStack({ align: "leading", spacing: 4, height: H - 60, maxWidth: "infinity", frameAlign: "topLeading" }, t(e.t, 15, "bold", { ...P, lineLimit: 2, textAlign: "leading", accentable: true, ...LEFT }),
        VStack({ align: "leading", spacing: 4, width: 68, frameAlign: "leading" }, w.day ? second(w.day, 13, { ...P, minScale: 0.8 }) : null, w.time ? second(w.time, 13, { ...P, minScale: 0.8 }) : null)); })), doors(W, H, PAGE || dayLink(today)));
    // A long name in a narrow row: the time goes before it, and both share the 2 lines.
    const row = (h, size, room) => e => { const w = whenOf(ctx, e), gap = { align: "leading", spacing: size > 13 ? 6 : 4, height: h, ...LEFT };
      // From large on, a holiday says at the end of its row how far off it is.
      if (e.holiday && !e.note && !medium) return tap(e, VStack(gap, t(e.t, size, "semibold", LEFT), HStack({ spacing: 8, maxWidth: "infinity" }, second(w.day, size, LEFT), w.time ? second(w.time, size, { width: 84, frameAlign: "trailing" }) : null)));
      if (e.t.length <= room) return tap(e, VStack(gap, t(e.t, size, "semibold", { ...P, ...LEFT }), line(e, size)));
      return tap(e, VStack(gap, t((w.day ? w.day + " " : "") + (w.day && e.all ? "" : w.time + " ") + "\u00B7 " + e.t, size, "semibold", { ...P, lineLimit: 2, textAlign: "leading", ...LEFT }))); };
    if (medium) return ZStack(root, at("bottomLeading", { padding: { leading: 8 } }, face(122)),
      List({ id: "day", spacing: 0, padding: { top: 16, bottom: 18, trailing: 20, leading: 142 } }, Header({ height: 32 }, home(t(rows.length > 2 ? short : !mine ? free : say({ weekday: "short", month: "short", day: "numeric" }), 15, "bold", { ...LEFT, height: 32, minScale: 0.85, accentable: true }), PAGE || dayLink(today))), rows.map(row(48, 13, 21))), door("topLeading", { top: 16, leading: 16 }, 112, H - 32, PAGE || dayLink(today)));
    // From large on: the day's count beside her on a green hill, then the rows.
    const few = rows.length < (xl ? 4 : 3), pitch = few ? 56 : 0, band = wide ? H : few ? H - (xl ? 140 : 49) - rows.length * pitch : xl ? 140 : 117, colW = wide ? 339 : W;
    const open = PAGE ? HStack({ height: xl || wide ? 36 : 32, padding: { horizontal: 16 }, background: ink, clip: "capsule" }, t("Open Gnomework", 15, "semibold", { color: ground })) : null;
    // All of the hill and the title of the list take a tap: to the household's page, else to today in Google Calendar. Where nothing takes it, the iPhone opens the chat that made the widget.
    const to = PAGE || dayLink(today), title = home(t("Coming up", 17, "semibold", { ...LEFT, height: 32 }), to);
    const count = mine ? mine + (mine === 1 ? " thing" : " things") + " today" : free;
    const words = VStack({ align: "leading", spacing: 2 }, second(say({ weekday: "long", month: "short", day: "numeric" })), t(count, 28, "bold", { contentTransition: "numericText", accentable: true }), (xl || wide) && !PAGE && s.read ? second(s.read + (s.read === 1 ? " calendar, " : " calendars, ") + s.found + (s.found === 1 ? " event" : " events")) : null);
    const hill = (w, h, size, pad) => ZStack({ align: "topLeading", width: w, height: h, background: well, clip: undefined }, VStack({ width: w, height: h, frameAlign: "bottomTrailing" }, face(size)), mat(w, h, pad.top, VStack({ align: "leading", spacing: xl || wide ? 14 : 8 }, words, open), to));
    if (wide) return HStack({ ...root, spacing: 0, align: "top" }, hill(colW, H, 214, { top: 20 }), VStack({ spacing: 8, ...FULL, padding: { top: 16, bottom: 14, leading: 32, trailing: 20 } }, week, ZStack({ align: "topTrailing", ...FULL }, List({ id: "day", spacing: 0 }, Header({ height: 32, padding: { trailing: 32 } }, title), rows.map(row(Math.floor((H - 144) / (H < 380 ? 3 : 4)), 15, 32))), round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }))));
    const body = H - band - (xl ? 12 : 4) - (xl ? 14 : 13) - (xl ? 82 : 0), n = xl ? 5 : 4;
    return VStack({ ...root, spacing: 0, align: "leading" }, hill(W, band, few ? Math.min(240, band - 72) : xl ? 118 : 106, { top: 16 }),
      VStack({ spacing: 8, ...FULL, padding: { top: xl ? 12 : 4, bottom: xl ? 14 : 13, horizontal: 20 } }, xl ? week : null, ZStack({ align: "topTrailing", ...FULL }, List({ id: "day", spacing: 0 }, Header({ height: 32, padding: { trailing: 32 } }, title), rows.map(row(pitch || Math.floor((body - 32) / n), xl || few ? 15 : 13, xl || few ? 32 : 42))), round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }))));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const n = ahead(ctx).filter(e => !e.holiday && e.day === dayOf(ctx.now, ctx.timeZone)).length; return VStack({ spacing: 0 }, ctx.state.at ? Text(String(n), { font: 20, weight: "bold", ...P }) : Icon("calendar", { font: 20 }), Text("today", { font: 13, lineLimit: 1, minScale: 0.8 })); },
    rectangular: ctx => { const e = ahead(ctx)[0], w = e && whenOf(ctx, e); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Gnomework", { font: 15, weight: "semibold" }),
      Text(e ? e.t : ctx.state.at ? "All clear" : "One moment", { font: 15, lineLimit: 1, ...P }), Text(e ? [w.day, w.time].filter(Boolean).join(" \u00B7 ") : sayDay(dayOf(ctx.now, ctx.timeZone), ctx.locale), { font: 15, lineLimit: 1, color: "secondary", ...P })); },
    inline: ctx => { const e = ahead(ctx)[0], w = e && whenOf(ctx, e); return Text(e ? (w.day || w.time) + " " + e.t : "All clear", { lineLimit: 1, ...P }); },
  },
};
