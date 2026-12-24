// Gnomework: the household's day at a glance, with the Head Gnome. It shows the person's own Google Calendar, and holds nothing of anyone's.
// PAGE: the address of this person's own Gnomework page. "Open Gnomework" goes there. Empty: no button.
const PAGE = "";
// HOLIDAYS: the ones this household celebrates, by the keys in DATES below.
const HOLIDAYS = ["newyear", "valentine", "stpatrick", "easter", "juneteenth", "july4", "halloween", "thanksgiving", "christmas"];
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
const FACE = `7D7026 108 34 67 82 35 144 30 188 43 232 42 249 35 256 25 255 23 248 27 241 18 236 8 246 9 263 17 271 32 276 49 273 60 267 72 247 81 207 92 187 113 170 135 168 140 172 142 183 111 188 95 208 91 221 93 241 111 264 102 266 95 256 93 258 94 290 106 305 121 309 120 325 128 338 151 352 169 350 181 368 206 379 224 382 240 376 265 397 265 405 260 411 248 412 256 417 269 413 275 402 272 389 262 378 273 377 282 371 294 375 301 373 304 394 292 400 271 427 211 447 176 499 499 499 497 459 470 440 439 430 415 405 389 392 390 371 418 357 435 340 444 318 457 308 463 315 463 325 442 351 440 365 449 376 465 374 456 372 450 360 455 351 478 332 483 316 480 301 470 287 488 239 483 235 469 238 474 227 472 213 464 201 444 190 445 173 433 148 404 121 379 109 363 87 343 77 323 74 289 44 233 16 197 7 169 8 144 15
EE8F54 352 152 337 161 313 201 330 213 299 220 282 234 274 250 272 274 290 306 283 344 298 366 306 363 339 372 368 373 402 367 419 358 433 345 445 319 457 308 449 297 444 260 423 230 412 193 400 185 389 185 369 197 368 188 376 179 393 175 404 181 403 177 379 154
7D7026 311 59 254 23 205 7 163 8 116 27 91 49 66 81 34 143 29 166 31 198 46 199 51 222 41 248 34 255 26 254 24 249 29 245 28 240 17 235 8 243 7 255 26 268 48 260 57 239 60 173 67 156 85 137 111 122 121 98 133 81 175 50 192 42 196 44 160 92 146 126 142 150 147 149 168 119 196 88 231 66 271 52 307 61,439 157 405 120 379 107 335 104 298 111 268 124 228 150 183 199 168 222 157 248 163 248 184 229 181 223 185 218 204 212 229 190 312 146 344 138 388 137 407 141 434 158
805B46 282 170 274 170 246 188 244 194 228 202 217 213 217 220 206 223 190 238 174 267 177 273 173 277 174 295 216 292 239 283 238 291 252 312 259 318 264 316 263 300 253 285 253 276 261 283 261 271 269 271 271 253 284 222 263 229 244 230 224 224 223 218 228 211 240 215 264 212 266 208 250 211 237 205 243 196 268 188,119 184 118 197 129 188 136 192 131 220 137 240 133 240 129 247 119 235 112 216 110 237 125 252 121 254 103 247 96 249 109 263 103 267 131 266 136 269 140 282 121 291 102 288 114 300 95 292 97 298 110 309 122 310 126 298 137 287 151 281 153 290 144 298 144 306 137 312 133 324 138 348 155 354 169 352 168 340 175 323 183 347 195 354 193 364 185 361 178 365 180 369 215 383 240 378 266 400 267 393 249 383 241 364 229 364 216 370 218 355 206 353 188 336 186 326 162 303 156 319 159 342 148 334 144 322 146 306 154 293 160 293 162 299 166 296 154 280 154 263 145 261 150 258 151 249 144 224 147 192 142 183
FAD6A8 274 419 271 435 279 456 295 475 312 484 326 488 353 487 364 481 379 463 380 457 372 451 318 427 295 400 291 400
7D7026 373 96 358 82 329 73 287 75 242 90 216 105 179 144 151 187 153 197 200 146 245 112 283 105 292 99 306 95 315 97 334 90
5F5417 376 100 363 92 332 89 317 95 290 98 281 104 241 112 215 130 182 160 155 193 152 188 146 193 143 210 145 235 151 231 171 199 229 144 272 119 328 105 379 108,196 41 178 46 131 80 110 120 83 136 66 154 59 171 56 237 45 260 28 267 17 261 6 248 8 264 16 272 37 277 59 268 68 249 68 240 77 232 67 212 67 176 74 154 102 131 119 146 128 149 132 116 169 68 194 51
41320C 187 55 168 66 130 115 126 148 107 131 100 130 73 152 66 174 66 214 75 230 67 238 67 247 58 266 47 274 63 265 74 245 82 207 73 210 73 192 79 176 90 167 96 170 85 188 88 196 103 178 114 171 128 168 141 174 141 155 149 119
EE8F54 312 380 306 391 312 419 327 434 370 452 378 462 386 462 383 457 396 443 399 431 392 406 318 379
5F5417 322 70 304 56 269 51 233 63 194 87 167 117 146 147 141 147 141 184 147 179 153 162 176 132 229 89 287 70 295 70 299 75 323 74
41320C 442 161 409 140 390 136 342 137 296 151 241 183 211 206 183 235 168 259 157 288 165 298 177 294 174 279 179 273 176 267 186 247 208 224 219 221 228 226 218 215 229 203 246 195 248 189 273 173 283 172 292 162 324 147 345 144 355 148 369 142 402 146 424 162 432 184 445 191 446 172
5F5417 225 441 243 468 251 486 248 494 245 481 236 475 235 467 222 455 235 478 233 484 239 499 282 499 287 492 295 492 300 499 333 499 330 493 308 486 289 475 271 441 273 425
FAD6A8 399 396 405 424 382 455 382 460 406 479 433 478 443 469 448 458 442 429 416 404
805B46 318 148 315 153 339 146 330 162 354 153 368 153 401 168 414 191 431 204 422 209 423 223 427 227 429 241 443 262 448 299 462 316 461 327 455 335 459 339 467 329 467 312 454 294 456 288 450 279 445 249 440 244 442 230 437 228 435 216 444 221 449 218 454 225 455 234 449 248 473 237 465 235 460 229 464 220 458 212 438 205 425 195 421 179 401 158 374 147 379 144 396 146 415 155 423 165 425 178 433 182 425 160 414 150 396 143 367 141 353 146 341 142
B48F7B 94 255 90 262 93 291 110 301 116 301 113 292 129 290 125 301 136 297 133 308 119 313 123 334 142 348 134 326 138 313 143 312 147 336 155 344 160 344 158 312 164 298 162 292 154 290 154 281 143 283 134 265 104 266
873E1B 329 488 330 497 338 493 354 493 385 469 403 484 413 485 415 489 409 499 499 499 499 465 445 475 442 479 423 482 420 479 402 475 380 459 357 483
D6BCAC 327 153 312 155 307 160 293 185 280 198 290 174 285 173 245 202 244 207 252 207 279 198 262 211 246 214 243 226 250 231 260 231 295 217 311 201 318 179 328 168 330 158
EE8F54 161 300 163 309 192 335 216 350 239 356 244 343 227 334 221 321 204 316 197 323 172 307 203 306 242 316 246 313 245 307 232 294 194 290 172 294
B48F7B 435 213 436 222 431 224 441 232 439 246 444 251 442 257 450 272 452 294 466 313 466 327 445 345 439 354 441 370 448 377 458 378 466 372 457 371 452 358 480 330 484 308 476 291 455 270 459 264 453 258 455 245 451 245 449 220
CE6A34 299 366 303 393 291 401 298 405 309 422 325 433 328 431 313 417 309 406 308 388 315 380 392 407 390 376 375 378 363 372 330 369 306 361
B48F7B 183 266 185 279 200 288 225 287 252 275 252 287 262 302 263 314 248 340 274 314 275 303 270 298 273 289 283 306 282 320 257 352 280 335 287 319 283 296 266 266 260 269 259 279 253 272 267 255 269 245 247 269 229 278 207 279 203 272
41320C 300 72 285 69 229 87 188 116 152 160 141 183 145 192 150 194 180 146 218 106 255 86 300 75
5F5417 132 39 115 46 82 86 59 123 54 140 45 146 50 165 55 162 59 143 102 95 131 48
41320C 286 116 271 118 228 143 170 197 146 234 149 254 144 263 155 263 169 224 200 181 238 145
B48F7B 117 185 110 188 94 207 90 233 96 248 125 256 127 251 112 236 108 240 98 221 100 206 108 204 107 232 111 233 114 229 127 248 139 242 133 219 130 227 120 228 115 224 116 205 125 201 133 210 137 190 127 188 122 191,342 146 329 146 290 161 266 187 241 195 241 200 235 203 237 209 266 211 291 190 305 165 314 156 326 155 326 174
D6BCAC 274 287 269 293 269 300 274 305 273 312 244 341 236 358 241 379 244 377 247 385 263 392 268 399 273 398 271 391 252 375 247 362 270 342 283 322 284 304
DE8613 234 492 226 471 214 458 208 458 191 472 175 499 234 499
B48F7B 372 146 387 152 393 147 411 154 422 171 419 175 405 158 392 152 420 181 422 193 431 203 455 212 442 204 438 198 440 192 461 202 468 219 459 223 459 230 463 236 473 234 475 218 467 202 428 178 424 171 426 167 417 154 397 145 377 143
41320C 388 159 408 187 417 214 394 215 385 226 384 246 387 247 388 233 394 225 398 238 409 242 415 237 419 223 425 237 432 241 423 211 432 207 433 202 415 189 401 165
5F5417 253 176 225 191 202 211 181 219 182 229 157 247 152 262 153 282 157 287 184 237 213 207
7D7026 286 440 290 448 303 449 310 454 300 455 297 458 300 463 312 463 318 459 326 463 316 470 318 474 330 474 343 466 338 476 346 476 360 469 348 452 343 452 343 462 338 460 337 452 330 446 326 447 326 456 322 456 314 437 310 438 309 447 297 426 293 427 294 438
B48F7B 274 232 271 230 258 235 253 241 240 236 227 247 230 253 235 251 236 254 224 264 210 263 200 255 215 255 220 251 189 248 185 251 185 256 192 267 215 269 220 272 236 264 255 243 271 241
5F5417 440 430 447 448 446 476 484 469 479 453 471 453 462 442 453 439 451 433
CE6A34 277 238 270 251 268 274 282 298 286 317 279 333 264 348 258 362 275 358 281 350 290 355 284 338 291 304 273 272,170 306 195 324 202 324 205 318 214 319 228 337 242 344 249 339 239 332 235 320 223 323 223 312 189 308 187 304
41320C 342 257 328 243 312 242 294 254 292 261 286 263 286 271 296 271 307 254 312 253 314 263 323 270 336 267
D6BCAC 271 240 254 241 234 263 224 270 202 273 202 277 215 281 240 275 254 265
DE8613 406 497 402 480 382 471 367 484 366 490 337 495 335 499 380 499 387 489 393 490 397 499
E98052 336 290 300 288 293 298 293 305 321 312 333 302
7D7026 427 421 423 422 426 438 422 434 417 436 421 454 415 456 413 446 409 445 401 465 430 466 431 462 421 455 435 455 439 451 438 447 431 445 438 438 438 432 433 432
41320C 297 359 282 348 273 357 256 363 259 376 268 371 295 376 302 374
B48F7B 173 321 167 338 171 359 177 366 185 366 187 362 195 365 197 353 185 346 179 325
41320C 184 327 185 335 204 354 217 357 218 363 208 371 209 375 230 365 237 368 238 355 214 347
7D7026 210 446 206 452 222 456 244 483 245 494 251 496 252 484 236 453 226 442
CE6A34 403 264 396 260 393 271 374 281 361 281 361 288 365 291 396 288 406 275
873E1B 186 304 188 309 221 313 220 324 233 321 242 336 249 338 254 333 248 318 211 306
5F5417 95 166 88 166 77 175 72 190 73 216 83 207 86 190 97 174
B48F7B 251 352 246 367 253 380 271 395 270 397 266 394 259 410 247 411 250 416 261 418 274 409 276 396 273 388 252 367 254 356
CE6A34 488 244 476 247 454 268 456 277 469 288 474 283 469 278
873E1B 367 187 369 200 391 186 398 186 412 194 404 178 395 174 382 174,328 205 307 202 303 208 307 206 308 212 281 227 276 243 301 221 330 216
41320C 270 426 270 443 288 477 306 487 330 494 331 487 303 478 286 463
EE8F54 489 238 481 234 455 244 453 262 459 265 478 248 488 245
873E1B 420 288 395 304 363 312 352 312 344 308 340 312 353 316 394 312 411 303
CE6A34 418 481 404 482 389 469 380 468 375 478 353 492 333 493 331 499 367 492 374 479 384 472 401 482 404 499 410 499 419 489 415 486,413 300 392 312 354 317 371 323 395 322 410 312
5F5417 32 198 42 240 46 240 52 228 47 197
CE6A34 343 156 330 161 319 174 308 197 309 204 315 204
D6BCAC 119 199 114 206 114 226 125 230 126 227 132 228 132 205,460 281 455 290 469 307 472 322 478 322 479 305 468 285,437 193 436 198 441 206 451 209 463 223 470 221 462 200 442 191
B48F7B 230 237 223 229 202 233 196 243 212 248 226 243,226 210 221 219 225 225 251 231 252 228 244 224 247 214
CE6A34 231 294 244 309 239 317 247 321 249 330 255 332 262 322 247 299
D6BCAC 238 251 225 248 213 254 199 253 199 257 211 265 226 265 237 256
FAE1CD 325 269 315 261 312 251 306 252 299 259 295 272 312 273
D6BCAC 99 204 96 217 99 230 110 242 112 237 106 226 110 203,389 146 390 153 403 159 417 177 422 175 423 169 412 153
805B46 265 343 253 355 251 369 261 379 271 379 280 373 266 370 260 374 257 368 267 347
41320C 202 454 200 464 217 459 235 482 236 476 223 455 215 451
FAE1CD 396 224 388 229 386 248 406 243 397 233
7D7026 450 434 452 441 460 443 469 454 480 455 479 450 481 447 474 441
DE8613 476 447 484 469 499 466 498 458
41320C 246 302 240 290 244 279 229 288 209 289
D6BCAC 98 268 105 279 121 282 122 269
EE8F54 485 247 469 271 471 282 476 280
873E1B 399 366 362 374 389 381 391 372
D6BCAC 136 294 124 298 119 314 134 310 138 299
CE6A34 392 410 397 427 394 438 396 442 404 432 406 416 403 421
41320C 309 205 285 220 281 228 309 214
873E1B 389 399 393 413 405 424 403 408 395 399,211 457 225 470 236 498 240 499 225 464 219 458
E98052 423 258 425 270 438 268 438 262 432 256
873E1B 379 494 379 499 398 499 393 488 385 488
CE6A34 213 458 225 473 233 499 238 499 226 468
DE8613 280 498 301 499 297 491 287 490
805B46 416 484 451 476 419 479
41320C 446 464 432 479 446 477
EE8F54 390 393 390 398 403 409 400 395,482 474 460 477 459 480 479 479`;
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

// The Head Gnome, traced from the approved picture. FACE holds the corner points of each shape, 500 to the width, and the curves go through their middles.
const GNOME = FACE.split("\n").map(row => { const at = row.indexOf(" "), d = [];
  for (const shape of row.slice(at + 1).split(",")) { const v = shape.split(" ").map(Number), n = v.length / 2, x = i => v[(i % n) * 2], y = i => v[(i % n) * 2 + 1], r = z => Math.round(z) / 500;
    d.push(["M", r((x(n - 1) + x(0)) / 2), r((y(n - 1) + y(0)) / 2)]);
    for (let i = 0; i < n; i++) d.push(["Q", r(x(i)), r(y(i)), r((x(i) + x(i + 1)) / 2), r((y(i) + y(i + 1)) / 2)]);
    d.push(["Z"]); }
  return { d, fill: "#" + row.slice(0, at) }; });
const gnome = size => ZStack({ width: size, height: size, label: "The Head Gnome" }, GNOME.map(p => Path({ d: p.d, fill: p.fill, width: size, height: size })));

const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const { well, ink, ground, t, second, round, root: base } = system({ ground: { light: "#EAF0EB", dark: "#1E2A21" }, well: { light: "#CFDDD1", dark: "#2E4033" }, ink: { light: "#2F4231", dark: "#EEF3EE" }, gray: { light: "#2F4231CC", dark: "#EEF3EEB3" } });
// The holidays, with the names and dates of the Gnomework page: key, name, how many days, first day in the year y. HOLIDAYS picks which ones show.
const easter = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - (b >> 2) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * (c >> 2) - h - (c % 4)) % 7, p = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114; return dayAt(y, Math.floor(p / 31), (p % 31) + 1); };
const on = (month, day) => y => [dayAt(y, month, day)], moves = table => y => (table[y] || "").split(" ").filter(Boolean).map(x => dayAt(y, ...x.split("-").map(Number)));
const DATES = [["newyear", "New Year's", 1, on(1, 1)], ["lunar", "Lunar New Year", 1, moves({ 2027: "2-6", 2028: "1-26", 2029: "2-13", 2030: "2-2" })], ["mardigras", "Mardi Gras", 1, y => [easter(y) - 47]], ["valentine", "Valentine's Day", 1, on(2, 14)], ["stpatrick", "St. Patrick's Day", 1, on(3, 17)],
  ["eid", "Eid", 1, moves({ 2027: "3-9 5-16", 2028: "2-26 5-5", 2029: "2-14 4-24", 2030: "2-4 4-13" })], ["easter", "Easter", 1, y => [easter(y)]], ["juneteenth", "Juneteenth", 1, on(6, 19)], ["july4", "July 4th", 1, on(7, 4)], ["diwali", "Diwali", 1, moves({ 2027: "10-29", 2028: "10-17", 2029: "11-5", 2030: "10-26", 2031: "11-14", 2032: "11-2" })], ["halloween", "Halloween", 1, on(10, 31)],
  ["muertos", "D\u00EDa de los Muertos", 2, on(11, 1)], ["thanksgiving", "Thanksgiving", 1, y => [dayAt(y, 11, 22 + ((11 - new Date(Date.UTC(y, 10, 1)).getUTCDay()) % 7))]], ["hanukkah", "Hanukkah", 8, moves({ 2026: "12-4", 2027: "12-24", 2028: "12-12", 2029: "12-1", 2030: "12-20", 2031: "12-9", 2032: "11-27" })], ["christmas", "Christmas", 1, on(12, 25)], ["kwanzaa", "Kwanzaa", 7, on(12, 26)]];
const holidays = today => { const y = new Date(today * DAY).getUTCFullYear(); return DATES.filter(d => HOLIDAYS.includes(d[0])).flatMap(([, name, long, first]) => [y - 1, y, y + 1].flatMap(first).filter(a => a + long > today).map(a => ({ t: name, holiday: true, all: true, a, b: a + long, u: "", day: Math.max(today, a) }))).sort((p, q) => p.day - q.day); };
const EVERY = 30, LATE = (EVERY - 1) * 60000, HOUR = 3600000, LEFT = { maxWidth: "infinity", frameAlign: "leading" }, P = { privacy: true };
const EVENT = /^https:\/\/www\.google\.com\/calendar\/event\?/, safe = u => (EVENT.test(u) && !/[\\\s]/.test(u) ? String(u) : "");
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
const ahead = ctx => { const o = settingsOf(ctx), now = ctx.now, today = dayOf(now, ctx.timeZone);
  return ctx.state.events.map(e => ({ ...e, day: Math.max(today, e.all ? e.a : dayOf(e.a, ctx.timeZone)) })).filter(e => (e.all ? o.showAllDayEvents && Math.max(e.b, e.a + 1) > today : e.b > now) && e.day < today + o.daysAhead)
    .concat(soon(ctx, today), missing(ctx, today)).sort((x, y) => x.day - y.day || x.all - y.all || x.a - y.a); };
const failed = ctx => !!ctx.loadError && ctx.now - ctx.state.at > LATE;
const whenOf = (ctx, e) => { const today = dayOf(ctx.now, ctx.timeZone), off = e.day - today, clock = formatOf(ctx.locale, { hour: "numeric", minute: "2-digit", hour12: ctx.units.hours === 12, timeZone: ctx.timeZone });
  const on = !e.all && e.a <= ctx.now, day = off === 0 ? "" : off < 7 ? sayDay(e.day, ctx.locale, { weekday: "short" }) : sayDay(e.day, ctx.locale, { month: "short", day: "numeric" });
  if (e.note) return { on: false, day: "", time: "Try later", end: "" };
  if (e.holiday) return { on: false, day: off === 0 ? "Today" : off === 1 ? "Tomorrow" : (off < 7 ? day : sayDay(e.day, ctx.locale, { month: "short", day: "numeric" })), time: off > 1 ? "in " + off + " days" : "", end: "" };
  return { on, day, time: e.all ? "All day" : on ? "Now" : clock.format(new Date(e.a)), end: e.all ? "" : clock.format(new Date(e.b)) }; };

widget = {
  layout: 2,
  settings: { daysAhead: { title: "Days ahead", type: "number", min: 1, max: 14, step: 1, default: 7 }, showAllDayEvents: { title: "Show all-day events", type: "toggle", default: true } },
  initialState: { events: [], at: 0, missed: 0 }, refreshMinutes: EVERY,
  leftOut: { small: ["refresh"], medium: ["refresh"] },
  async load(ctx) {
    // Each calendar of the household, as the Gnomework page reads them: 1 call for the list, 7 at most for the events.
    const list = (await connector.call("list_calendars", {})).data;
    if (!list || !Array.isArray(list.calendars)) throw new Error("list_calendars gave another shape");
    const ids = list.calendars.map(c => String(c?.id || "")).filter(id => id && !/#holiday@|group\.v\.calendar/.test(id)).slice(0, 7);
    const today = dayOf(ctx.now, ctx.timeZone), at = day => new Date(day * DAY).toISOString().slice(0, 10) + "T00:00:00";
    const got = await Promise.allSettled((ids.length ? ids : ["primary"]).map(async calendarId => rowsOf((await connector.call("list_events", { calendarId, startTime: at(today), endTime: at(today + 14), timeZone: ctx.timeZone, orderBy: "startTime", pageSize: 25 })).data)));
    if (got.every(r => r.status === "rejected")) throw got[0].reason;
    const seen = new Set(), all = got.flatMap(r => r.value || []).filter(e => { const key = e.t.toLowerCase() + e.a; return !seen.has(key) && seen.add(key); });   // 1 event in 2 calendars shows once
    ctx.state.events = all.sort((x, y) => (x.all ? x.a * DAY : x.a) - (y.all ? y.a * DAY : y.a)).slice(0, 30); ctx.state.at = ctx.now; ctx.state.missed = got.filter(r => r.status === "rejected").length;
  },
  // A new picture when something starts or ends, and at midnight. 5 at most: the gnome is in each one.
  timeline(ctx) { const at = ctx.state.events.filter(e => !e.all && e.b > ctx.now).slice(0, 4).flatMap(e => [e.a, e.b]);
    return [...new Set([...at, new Date(ctx.now).setHours(24, 0, 1), ctx.loadError ? ctx.state.at + LATE + 1000 : 0])].filter(x => x > ctx.now).sort((x, y) => x - y).slice(0, 5).map(at => ({ at, state: {} })); },
  relevantNow(ctx) { return ctx.state.events.some(e => !e.all && ctx.now >= e.a - HOUR / 2 && ctx.now < e.a); },
  actions: { async refresh(ctx) { await widget.load(ctx); } },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.family, s = ctx.state, today = dayOf(ctx.now, ctx.timeZone), rows = ahead(ctx), small = f === "small", medium = f === "medium", wide = f === "extraWide", xl = f === "extraLarge";
    const root = { ...base, fullBleed: true, padding: 0, align: "topLeading", design: "rounded" }, say = o => sayDay(today, ctx.locale, o), short = say({ weekday: "short" }) + " " + say({ day: "numeric" });
    const at = (align, o, ...kids) => VStack({ ...FULL, frameAlign: align, ...o }, kids);
    const her = size => at("bottomTrailing", {}, gnome(size));
    const again = at("topTrailing", { padding: { top: 16, trailing: 20 } }, round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }));
    const mine = rows.filter(e => e.day === today && !e.holiday).length;
    // The next 7 days: a dot for each thing, and today marked by its name.
    const week = VStack({ spacing: 8, height: 64, maxWidth: "infinity" }, HStack({ spacing: 0, maxWidth: "infinity" }, Array.from({ length: 7 }, (_, i) => { const n = rows.filter(e => e.day === today + i).length;
      return VStack({ spacing: 6, maxWidth: "infinity" }, t(sayDay(today + i, ctx.locale, { weekday: "short" }), 13, i ? "regular" : "bold"), ZStack({ width: 32, height: 32, background: n ? ink : well, clip: "circle" }, n ? t(n, 15, "bold", { color: ground }) : null)); })));
    const free = failed(ctx) ? "Not loaded" : !s.at ? "One moment" : s.missed ? "Some missing" : "Free today";
    if (!rows.length) { const [big, note] = failed(ctx) ? ["No calendar", "Not loaded"] : !s.at ? ["Hello", "One moment"] : ["All clear", settingsOf(ctx).daysAhead > 1 ? "Next " + settingsOf(ctx).daysAhead + " days" : "Today"];
      const size = small ? 70 : medium ? 122 : f === "large" ? 160 : wide ? 300 : 280;
      return ZStack(root, her(size), at("topLeading", { align: "leading", spacing: 6, padding: 20 }, second(small ? short : say({ weekday: "long", month: "short", day: "numeric" })), t(big, small ? 20 : medium ? 28 : 34, "bold", { accentable: true, width: small ? 122 : medium ? 182 : 250, frameAlign: "leading", minScale: 0.75 }), second(note),
        small || medium || !s.at || failed(ctx) ? null : VStack({ padding: { top: wide ? 30 : 10 }, width: wide ? 380 : W - 40 }, week)), small || medium ? null : again); }
    const line = (e, size) => { const w = whenOf(ctx, e); return second(w.on ? "Now \u00B7 to " + w.end : (w.day ? w.day + (w.time ? " \u00B7 " : "") : "") + (e.holiday ? w.time : w.day && e.all ? "all day" : w.time), size, e.holiday ? {} : P); };
    const tap = (e, node) => (e.u ? Link(e.u, node) : node);
    if (small) return ZStack(root, her(72), List({ id: "day", spacing: 0, padding: { top: 12, horizontal: 20, bottom: 16 } }, Header({ height: 32 }, t(short, 15, "semibold", { ...LEFT, minScale: 0.85 })),
      rows.map(e => { const w = whenOf(ctx, e); return (VStack({ align: "leading", spacing: 4, height: H - 60, maxWidth: "infinity", frameAlign: "topLeading" }, t(e.t, 15, "bold", { ...P, lineLimit: 2, textAlign: "leading", accentable: true, ...LEFT }),
        VStack({ align: "leading", spacing: 4, width: 68, frameAlign: "leading" }, w.day ? second(w.day, 13, { ...P, minScale: 0.8 }) : null, w.time ? second(w.time, 13, { ...P, minScale: 0.8 }) : null))); })));
    // A long name in a narrow row: the time goes before it, and both share the 2 lines.
    const row = (h, size, room) => e => { const w = whenOf(ctx, e), gap = { align: "leading", spacing: size > 13 ? 6 : 4, height: h, ...LEFT };
      // From large on, a holiday says at the end of its row how far off it is.
      if (e.holiday && !e.note && !medium) return VStack(gap, t(e.t, size, "semibold", LEFT), HStack({ spacing: 8, maxWidth: "infinity" }, second(w.day, size, LEFT), w.time ? second(w.time, size, { width: 84, frameAlign: "trailing" }) : null));
      if (e.t.length <= room) return tap(e, VStack(gap, t(e.t, size, "semibold", { ...P, ...LEFT }), line(e, size)));
      return tap(e, VStack(gap, t((w.day ? w.day + " " : "") + (w.day && e.all ? "" : w.time + " ") + "\u00B7 " + e.t, size, "semibold", { ...P, lineLimit: 2, textAlign: "leading", ...LEFT }))); };
    if (medium) return ZStack(root, at("bottomLeading", { padding: { leading: 8 } }, gnome(122)),
      List({ id: "day", spacing: 0, padding: { top: 16, bottom: 18, trailing: 20, leading: 142 } }, Header({ height: 32 }, t(rows.length > 2 ? short : !mine ? free : say({ weekday: "short", month: "short", day: "numeric" }), 15, "bold", { ...LEFT, minScale: 0.85, accentable: true })), rows.map(row(48, 13, 21))));
    // From large on: the day's count beside her on a green hill, then the rows.
    const few = rows.length < (xl ? 4 : 3), pitch = few ? 56 : 0, band = wide ? H : few ? H - (xl ? 130 : 49) - rows.length * pitch : xl ? 140 : 117, colW = wide ? 339 : W;
    const open = PAGE ? Link(PAGE, HStack({ height: xl || wide ? 36 : 32, padding: { horizontal: 16 }, background: ink, clip: "capsule" }, t("Open Gnomework", 15, "semibold", { color: ground }))) : null;
    const count = mine ? mine + (mine === 1 ? " thing" : " things") + " today" : free;
    const words = VStack({ align: "leading", spacing: 2 }, second(say({ weekday: "long", month: "short", day: "numeric" })), t(count, 28, "bold", { contentTransition: "numericText", accentable: true }));
    const hill = (w, h, size, pad) => ZStack({ align: "topLeading", width: w, height: h, background: well, clip: undefined }, VStack({ width: w, height: h, frameAlign: "bottomTrailing" }, gnome(size)), VStack({ align: "leading", spacing: xl || wide ? 14 : 8, padding: pad }, words, open));
    if (wide) return HStack({ ...root, spacing: 0, align: "top" }, hill(colW, H, 214, 20), VStack({ spacing: 8, ...FULL, padding: { top: 16, bottom: 14, leading: 32, trailing: 20 } }, week, ZStack({ align: "topTrailing", ...FULL }, List({ id: "day", spacing: 0 }, Header({ height: 32, padding: { trailing: 32 } }, t("Coming up", 17, "semibold", LEFT)), rows.map(row(Math.floor((H - 134) / 4), 15, 32))), round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }))));
    const body = H - band - (xl ? 12 : 4) - (xl ? 14 : 13) - (xl ? 72 : 0), n = xl ? 5 : 4;
    return VStack({ ...root, spacing: 0, align: "leading" }, hill(W, band, few ? Math.min(240, band - 72) : xl ? 118 : 106, { top: 16, leading: 20 }),
      VStack({ spacing: 8, ...FULL, padding: { top: xl ? 12 : 4, bottom: xl ? 14 : 13, horizontal: 20 } }, xl ? week : null, ZStack({ align: "topTrailing", ...FULL }, List({ id: "day", spacing: 0 }, Header({ height: 32, padding: { trailing: 32 } }, t("Coming up", 17, "semibold", LEFT)), rows.map(row(pitch || Math.floor((body - 32) / n), xl || few ? 15 : 13, xl || few ? 32 : 42))), round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }))));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const n = ahead(ctx).filter(e => !e.holiday && e.day === dayOf(ctx.now, ctx.timeZone)).length; return VStack({ spacing: 0 }, ctx.state.at ? Text(String(n), { font: 20, weight: "bold", ...P }) : Icon("calendar", { font: 20 }), Text("today", { font: 13, lineLimit: 1, minScale: 0.8 })); },
    rectangular: ctx => { const e = ahead(ctx)[0], w = e && whenOf(ctx, e); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Gnomework", { font: 15, weight: "semibold" }),
      Text(e ? e.t : ctx.state.at ? "All clear" : "One moment", { font: 15, lineLimit: 1, ...P }), Text(e ? [w.day, w.time].filter(Boolean).join(" \u00B7 ") : sayDay(dayOf(ctx.now, ctx.timeZone), ctx.locale), { font: 15, lineLimit: 1, color: "secondary", ...P })); },
    inline: ctx => { const e = ahead(ctx)[0], w = e && whenOf(ctx, e); return Text(e ? (w.day || w.time) + " " + e.t : "All clear", { lineLimit: 1, ...P }); },
  },
};
