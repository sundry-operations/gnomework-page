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
const FACE = `777124 924 747 874 711 967 675 964 625 963 606 947 592 946 575 946 541 975 510 972 477 971 464 944 482 941 465 938 447 946 430 936 414 925 397 901 394 892 376 879 352 884 325 865 300 812 228 721 186 648 144 473 43 335 0 168 124 106 200 46 303 69 405 75 433 90 463 84 491 69 560 52 455 26 482 19 489 17 499 17 509 17 519 21 530 29 537 157 642 154 273 269 341 301 361 195 388 185 434 184 435 184 437 184 438 180 476 216 496 216 526 216 539 195 523 192 522 182 521 189 570 191 576 199 606 224 601 238 621 247 634 240 653 251 667 254 671 413 757 421 759 444 765 469 751 489 762 557 799 490 831 513 832 593 836 485 734 575 746 585 747 598 751 604 761 640 824 354 912 385 962 417 1000 923 1000 988 970 1000 918 769 822 779 760 784 730 837 708 856 687 864 678 901 621 917 629 940 640 886 700 882 714 878 732 909 769 924 747,598 111 597 97 566 83 556 76 453 14 345 0 238 55 146 107 38 269 62 378 69 411 107 404 97 453 96 456 96 459 95 461 93 467 91 473 89 478 87 483 85 487 83 491 58 539 58 478 41 474 22 469 9 496 19 510 41 541 87 535 103 502 128 453 112 389 125 336 137 288 187 274 217 242 266 190 289 132 359 99 406 77 299 225 290 268 289 270 283 299 288 299 296 299 311 276 315 271 374 201 433 128 529 111 551 107 577 116 598 111,305 385 308 385 470 237 525 218 572 201 625 188 675 185 680 185 739 190 734 182 694 109 499 167 449 201 403 232 365 278 335 324 325 338 300 367 305 385
755F50 925 748 881 687 963 694 964 630 965 589 925 560 917 521 911 489 950 499 952 479 953 473 940 476 940 465 939 411 929 419 897 382 884 367 886 347 880 330 853 257 756 266 695 272 646 277 601 292 557 316 493 350 422 393 374 450 357 471 347 498 329 517 327 519 325 520 323 520 322 520 321 520 320 520 265 476 346 339 246 372 221 380 203 398 193 421 170 469 207 484 216 525 217 528 215 530 211 530 189 534 179 514 187 560 194 597 217 598 237 619 249 633 247 659 262 676 288 704 308 691 336 704 363 717 375 745 408 754 432 761 456 752 479 758 547 779 509 832 530 825 569 811 523 774 532 758 547 730 587 761 603 747 618 735 590 708 581 702 546 679 579 654 577 620 572 572 541 545 553 494 564 453 595 443 619 412 649 373 664 304 730 314 823 327 863 521 892 596 898 612 916 618 922 634 934 667 885 689 882 719 880 736 909 767 925 748
C2642E 917 619 922 610 899 574 915 570 925 567 935 581 945 579 928 553 981 504 972 475 971 471 963 472 961 472 940 475 931 466 910 483 902 489 898 514 889 506 824 451 853 344 764 308 680 273 652 336 609 391 575 434 542 449 536 509 532 555 566 596 561 638 557 667 503 694 511 723 517 742 563 713 579 725 639 769 559 816 603 822 631 826 660 826 688 826 723 826 775 834 808 817 818 812 773 774 781 753 794 721 845 711 866 682 872 674 899 606 917 619,316 604 310 630 501 805 530 643 544 565 326 562 316 604
F0965A 907 607 890 536 800 234 687 315 667 328 661 353 647 372 621 406 577 428 561 469 539 525 560 561 571 615 578 646 563 677 579 706 606 756 776 751 821 725 846 710 865 681 882 658 890 646 911 623 907 607
755F50 760 296 819 251 845 386 885 374 892 372 891 362 891 357 890 248 677 274 616 298 537 327 453 380 394 441 363 473 351 515 324 548 322 550 319 554 315 553 280 540 307 398 288 374 278 361 231 363 237 386 239 393 257 376 264 379 270 382 273 485 265 488 247 494 241 446 226 445 221 444 222 457 222 460 223 477 255 502 226 501 222 501 202 497 201 505 200 515 221 520 211 531 222 543 281 522 274 560 268 589 227 571 213 579 206 583 224 592 220 596 212 602 179 590 219 614 256 636 280 544 302 567 311 576 229 675 293 702 334 719 351 659 352 659 352 659 389 712 388 716 388 725 351 728 359 735 394 768 441 750 480 763 487 765 529 799 533 794 539 787 513 774 510 772 487 756 488 730 473 713 467 707 338 621 330 618 300 606 327 716 296 655 293 648 290 641 290 633 287 559 463 577 502 617 504 620 517 638 523 634 538 623 501 573 512 558 525 564 553 507 540 490 523 498 513 531 499 544 477 565 396 587 377 552 369 537 430 548 435 541 436 539 369 532 380 510 387 497 540 489 552 461 553 457 550 456 546 455 527 452 456 469 450 436 447 415 512 434 523 422 515 413 483 424 482 408 480 397 639 297 666 293 686 290 659 317 670 318 721 323 750 302 797 342 824 365 885 526 891 561 896 588 919 614 920 640 920 643 915 674 921 670 952 652 876 485 872 442 871 437 873 434 878 436 931 456 885 504 926 483 930 481 936 478 937 473 939 467 928 463 925 459 919 451 930 441 922 432 905 411 873 407 854 388 837 370 832 345 812 327 800 318 765 308 760 296
777124 874 315 869 294 837 269 822 255 703 144 510 244 418 341 402 359 317 459 329 482 358 478 358 449 376 436 457 379 550 320 644 288 688 272 752 267 798 279 817 284 856 320 874 315
F5D1A3 747 930 751 895 668 869 646 855 610 831 576 783 548 846 502 947 735 1000 747 930
57531A 755 209 766 172 630 188 627 189 576 199 524 212 478 236 437 257 267 375 292 439 297 450 310 440 315 436 375 387 415 320 482 278 538 244 605 221 670 214 680 213 752 221 755 209,15 505 13 507 14 510 14 512 17 559 90 560 115 531 181 452 91 363 167 293 176 284 186 276 199 273 202 272 205 272 208 272 221 273 235 289 248 286 252 285 255 282 257 278 286 215 307 161 367 116 371 113 397 96 389 87 355 51 233 219 214 238 188 267 151 279 131 314 98 368 140 458 96 506 58 546 20 502 15 505,451 918 451 932 475 987 488 993 494 996 501 997 508 997 535 1000 564 981 585 984 600 987 649 1000 663 994 665 991 658 988 657 987 633 972 605 965 584 946 547 913 561 845 506 864 448 883 473 917 493 958 493 959 504 983 497 982 477 979 476 920 451 918,251 84 230 76 70 295 99 319 104 324 114 298 116 295 156 230 214 181 246 110 247 107 258 87 251 84
3B330A 361 120 316 113 267 251 252 279 241 299 219 259 206 261 184 263 156 294 146 311 95 394 183 448 101 544 190 526 131 392 165 347 168 344 185 329 188 339 190 347 163 382 175 386 187 390 215 354 225 348 244 334 257 348 273 342 280 340 282 329 284 323 293 290 296 258 310 226 323 195 361 154 361 120,560 234 472 229 302 420 296 505 296 509 289 521 293 524 318 546 297 495 385 384 434 322 496 289 556 240 559 238 560 237 560 234
F0965A 769 920 761 892 809 867 789 833 774 806 645 756 620 769 613 773 615 788 615 793 621 859 707 915 769 920
57531A 286 346 287 347 289 347 291 346 332 322 380 231 450 189 484 169 544 137 586 145 593 146 645 156 634 138 561 17 284 234 282 320 282 326 279 342 286 346,477 374 474 375 472 376 469 378 464 381 460 384 455 387 449 391 244 516 313 557 324 563 343 521 346 516 381 460 440 427 477 374
F5D1A3 805 808 800 812 805 842 803 850 792 889 752 923 804 949 820 957 839 960 856 954 953 923 829 791 805 808
B18D79 277 687 287 680 261 645 281 633 287 630 295 680 311 682 315 682 326 608 324 598 317 561 200 508 186 515 180 517 182 531 182 536 185 641 233 578 250 582 260 585 248 596 254 599 258 601 266 594 269 598 278 613 243 622 241 635 240 645 261 699 277 687,928 745 927 741 910 738 908 727 904 687 975 669 963 622 955 590 927 570 915 542 906 520 909 425 874 430 869 431 872 442 867 446 865 447 865 448 866 450 872 459 924 609 930 630 933 637 932 644 929 651 917 675 878 694 880 724 881 746 930 760 928 745,506 667 519 667 546 631 549 617 550 614 537 581 547 584 601 601 528 677 526 693 603 685 561 571 535 540 519 522 519 562 512 551 503 535 528 517 528 503 492 519 482 555 436 557 422 558 379 527 369 538 365 543 370 553 373 557 409 603 461 545 497 561 539 580 510 638 506 667,265 444 256 445 237 463 232 438 222 392 253 419 264 413 272 409 275 383 266 378 217 356 162 438 187 483 193 494 244 521 252 507 256 499 160 438 206 411 211 408 213 413 214 418 220 448 219 478 256 491 284 501 273 443 265 444,748 290 750 292 752 292 755 293 777 300 803 301 823 315 833 322 849 360 830 340 821 331 808 310 793 309 794 320 875 430 902 419 896 414 866 381 895 391 910 397 924 408 930 424 937 442 914 444 924 463 930 477 944 469 947 457 959 406 897 386 867 360 843 338 798 256 748 290,428 503 417 496 367 490 373 514 393 594 547 476 545 469 543 463 529 468 525 469 510 473 482 473 471 480 468 482 466 484 463 487 452 499 475 504 462 516 454 524 399 532 407 512 410 505 423 508 428 503
8C451E 822 986 827 999 1000 1000 997 959 995 947 983 943 972 942 926 937 882 960 835 952 810 947 786 926 760 930 758 930 756 931 755 931 733 941 659 983 659 984 656 999 696 987 701 985 747 966 798 925 822 986
D7BCAC 567 381 572 334 493 390 489 410 505 418 533 392 547 403 539 417 477 426 490 449 526 509 679 357 653 315 634 283 577 378 567 381,530 483 521 467 472 519 465 523 460 526 402 546 404 551 425 593 543 503 530 483
F0965A 358 618 367 593 490 647 488 618 482 566 327 582 324 607 321 629 462 735 482 701 508 658 374 634 365 627 363 626 357 622 358 618
C2642E 653 864 658 847 587 789 623 768 624 767 626 766 627 766 631 766 842 839 775 758 766 747 716 747 702 744 647 731 600 700 603 767 605 807 582 802 621 839 629 846 642 862 653 864,968 492 966 489 960 492 957 494 927 509 887 550 934 571 950 578 945 542 948 534 951 528 974 498 968 492
3B330A 589 143 538 95 239 320 290 382 303 397 346 308 392 259 440 206 583 150 589 143
B18D79 654 336 659 340 687 296 673 292 629 281 475 403 478 410 481 419 496 420 503 420 577 424 583 338 636 312 638 311 640 311 642 311 657 311 647 332 654 336,350 645 334 644 323 751 382 729 411 719 374 694 369 683 365 676 361 646 350 645
D7BCAC 545 579 535 582 542 617 538 626 514 673 438 713 497 768 507 778 525 795 540 797 550 799 496 739 499 729 510 686 576 661 566 611 565 605 555 575 545 579
DC8515 364 986 375 1000 462 1000 461 974 458 876 346 951 364 986,688 995 716 1000 749 988 773 983 781 982 813 1000 809 982 801 917 707 976 688 995
777124 613 908 588 931 617 916 639 920 663 925 627 938 635 945 645 954 711 938 712 933 713 926 707 919 702 914 699 910 644 905 643 904 627 890 591 853 589 853 587 854 587 858 587 860 586 872 570 882 578 891 587 901 606 898 613 908,853 927 854 924 851 922 850 919 842 904 867 909 872 901 876 894 871 843 851 843 847 843 840 898 840 904 838 917 796 880 809 921 812 932 847 937 853 927,415 901 416 907 466 938 473 948 476 951 494 995 500 989 514 975 472 868 423 892 420 894 415 897 415 901
57531A 886 863 883 865 890 999 960 934 979 915 891 859 886 863
755F50 526 694 518 690 504 718 503 724 496 767 586 764 599 740 600 737 599 734 598 731 578 672 551 730 526 718 518 714 531 697 526 694
C2642E 550 485 509 500 570 601 568 622 567 650 513 718 530 720 614 730 559 584 551 542 548 524 557 501 550 485,350 613 348 618 358 625 361 627 385 646 411 633 432 647 439 651 481 705 493 680 504 659 363 583 350 613,664 993 672 1000 738 960 768 952 806 940 797 1000 830 983 833 980 838 975 837 970 836 960 819 964 813 962 797 958 788 944 774 938 759 933 698 977 679 984 677 984 663 988 664 993
B18D79 501 712 467 737 534 773 538 789 529 790 477 840 524 832 580 822 514 724 501 712
F0965A 912 527 919 530 985 488 975 476 951 446 883 514 912 527
EF834E 677 584 683 624 584 638 578 597 573 557 671 543 677 584,883 531 878 563 820 553 826 520 832 488 889 499 883 531
C75F32 594 501 624 469 651 467 682 499 647 474 629 476 594 501,764 468 766 433 787 413 822 422 788 421 773 435 764 468,724 569 718 539 795 493 810 537 823 573 731 602 724 569
FBEADB 590 545 603 496 657 470 684 523 660 544 619 547 590 545,773 496 773 487 773 477 776 468 782 452 805 425 824 442 829 446 832 453 832 460 833 487 792 491 773 496
4A2212 676 524 668 552 617 529 634 500 647 478 682 503 676 524,798 444 814 422 847 461 824 478 806 492 786 459 798 444
1C0F0A 657 503 672 503 672 528 657 528 641 528 641 503 657 503,819 474 805 476 800 451 814 448 828 446 832 471 819 474,575 541 578 538 583 537 586 533 593 524 595 512 603 504 635 470 668 489 685 523 660 493 624 482 600 523 597 528 595 541 591 545 588 547 577 542 575 541,574 528 584 529 588 526 594 518 591 533 589 535 574 528,584 514 592 517 595 512 600 507 599 511 597 516 595 520 591 518 588 516 584 514,838 445 831 457 819 434 804 439 780 446 776 475 773 496 771 496 771 494 771 492 769 475 769 457 781 443 799 421 820 428 838 445,817 431 819 430 820 429 821 428 823 431 825 436 826 439 823 437 820 434 817 431,825 438 827 435 830 433 833 430 833 435 832 440 832 445 829 443 827 440 825 438,830 454 836 454 833 475 829 476 827 470 830 460 830 454
F3E6DF 633 509 634 505 645 507 644 511 643 516 633 514 633 509,795 456 794 452 803 449 804 453 805 457 797 461 795 456
5E2F18 555 497 555 482 558 468 566 455 578 437 634 389 655 415 658 418 664 429 658 432 651 436 641 434 634 435 593 439 569 460 555 497,742 400 715 362 793 313 826 390 781 357 778 367 742 400
E8804B 727 568 718 545 790 491 807 534 822 568 737 595 727 568
F5AE7C 768 537 766 531 782 525 784 531 786 537 770 543 768 537
6E2813 746 575 750 561 762 565 772 571 761 571 755 571 746 575,793 565 794 556 798 554 806 550 805 559 800 561 793 565
BE4C2C 684 622 697 624 708 628 721 626 736 625 748 617 763 612 788 604 820 603 838 579 811 630 735 645 684 622
DB643C 704 630 754 630 784 628 826 599 827 610 822 620 814 628 783 657 738 648 704 630
5A1C10 682 620 683 619 685 619 687 619 694 620 702 623 709 625 731 630 753 627 774 620 797 613 817 599 832 582 835 579 836 576 839 579 808 616 761 638 712 631 701 629 690 627 682 620
C9552B 631 574 631 572 635 572 635 574 635 577 631 577 631 574,619 584 621 584 621 588 619 588 617 588 617 584 619 584,591 584 593 584 593 588 591 588 589 588 589 584 591 584,660 561 662 561 662 565 660 565 657 565 657 561 660 561,752 509 750 509 750 505 752 505 755 505 755 509 752 509,746 503 746 505 743 505 743 503 743 501 746 501 746 503,736 518 736 516 739 516 739 518 739 521 736 521 736 518,839 500 837 500 837 497 839 497 841 497 841 500 839 500,833 526 833 523 836 523 836 526 836 528 833 528 833 526,866 515 868 515 868 518 866 518 864 518 864 515 866 515,854 534 856 534 856 538 854 538 852 538 852 534 854 534,822 522 822 524 818 524 818 522 818 520 822 520 822 522`;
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

// The Head Gnome, traced from the approved picture. A row of FACE is a color and its shapes: a start point, then six numbers per curve, in thousandths of the width.
// Each shape gets a frame of its own size. The Home Screen has little memory, and dozens of layers as large as the whole picture are too many for it.
// A shape that ends near the edge of the picture gets a frame up to that edge, a hair less, so that rounding never carries it over.
const pt = z => Math.round(z * 100) / 100;
const GNOME = FACE.split("\n").map(row => { const at = row.indexOf(" "), shapes = row.slice(at + 1).split(",").map(s => s.split(" ").map(Number)), all = shapes.flat(), d = [];
  const X = all.filter((_, i) => i % 2 === 0), Y = all.filter((_, i) => i % 2), x = Math.min(...X), y = Math.min(...Y), edge = z => z > 920 ? 1000 : z, w = edge(Math.max(...X)) - x, h = edge(Math.max(...Y)) - y;
  const fit = v => v.map((z, i) => { const span = i % 2 ? h : w, k = span > 150 ? 1000 : 100; return Math.round((z - (i % 2 ? y : x)) / span * k) / k; });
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
