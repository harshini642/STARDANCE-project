import curses
import random
import time

WIDTH = 30
HEIGHT = 20
 

def main(stdscr):
    curses.curs_set(0)
    stdscr.nodelay(True)
    stdscr.timeout(100)

    rocket_x = WIDTH // 2
    score = 0
    asteroids = []

    while True:
        key = stdscr.getch()

        if key == curses.KEY_LEFT and rocket_x > 1:
            rocket_x -= 1
        elif key == curses.KEY_RIGHT and rocket_x < WIDTH - 2:
            rocket_x += 1
        elif key == ord("q"):
            break

        if random.randint(1, 4) == 1:
            asteroids.append([random.randint(1, WIDTH - 2), 0])

        for asteroid in asteroids:
            asteroid[1] += 1

        asteroids = [a for a in asteroids if a[1] < HEIGHT]

        for asteroid in asteroids:
            if asteroid[1] == HEIGHT - 1 and asteroid[0] == rocket_x:
                stdscr.clear()
                stdscr.addstr(HEIGHT // 2, WIDTH // 2 - 5, "GAME OVER")
                stdscr.addstr(HEIGHT // 2 + 1, WIDTH // 2 - 7, f"Final Score: {score}")
                stdscr.refresh()
                time.sleep(3)
                return

        score += 1

        stdscr.clear()

        for x in range(WIDTH):
            stdscr.addch(0, x, "-")
            stdscr.addch(HEIGHT, x, "-")

        for asteroid in asteroids:
            stdscr.addch(asteroid[1] + 1, asteroid[0], "O")

        stdscr.addch(HEIGHT, rocket_x, "^")

        stdscr.addstr(HEIGHT + 2, 0, f"NASA Rocket Escape  Score: {score}")
        stdscr.addstr(HEIGHT + 3, 0, "← → Move   Q Quit")

        stdscr.refresh()


if __name__ == "__main__":
    curses.wrapper(main)