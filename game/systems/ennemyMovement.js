import { walls } from '../world/wall.js'
import { bricks } from '../world/bricks.js'

function direction(ennemy, way) {
    ennemy.keys.ArrowUp    = false;
    ennemy.keys.ArrowRight = false;
    ennemy.keys.ArrowDown  = false;
    ennemy.keys.ArrowLeft  = false;
    switch (way) {
        case "left":  ennemy.keys.ArrowLeft  = true; break;
        case "right": ennemy.keys.ArrowRight = true; break;
        case "up":    ennemy.keys.ArrowUp    = true; break;
        case "down":  ennemy.keys.ArrowDown  = true; break;
    }
    ennemy.currentDirection = way;
}

function collides(ennemy, obstacle) {
    const ex = ennemy.position.x;
    const ey = ennemy.position.y;
    const s  = ennemy.size;
    return (
        ex     < obstacle.x + obstacle.width  &&
        ex + s > obstacle.x                   &&
        ey     < obstacle.y + obstacle.height &&
        ey + s > obstacle.y
    );
}

function isBlocked(ennemy) {
    return (
        walls.some(w => collides(ennemy, w)) ||
        bricks.some(b => collides(ennemy, b))
    );
}

function canGo(ennemy, way, distance) {
    const s = ennemy.size;
    const x = ennemy.position.x;
    const y = ennemy.position.y;
    if (way === "right" && x >= ennemy.right  - s + 10) return false;
    if (way === "left"  && x <= -15)                    return false;
    if (way === "up"    && y <= -30)                    return false;
    if (way === "down"  && y >= ennemy.bottom - s - 10) return false;
    const simX = x + (way === "right" ? distance : way === "left" ? -distance : 0);
    const simY = y + (way === "down"  ? distance : way === "up"   ? -distance : 0);
    const sim  = { position: { x: simX, y: simY }, size: s };
    return (
        !walls.some(w => collides(sim, w)) &&
        !bricks.some(b => collides(sim, b))
    );
}

function randomDirection(ennemy, distance) {
    const all  = ["right", "left", "up", "down"];
    const free = all.filter(d => canGo(ennemy, d, distance));
    if (free.length > 0) {
        return free[Math.floor(Math.random() * free.length)];
    }
    return ennemy.currentDirection;
}

export function EnnemyMove(ennemy, deltaTime) {
    const distance = ennemy.speed * deltaTime * 60

    if (!ennemy.currentDirection) {
        direction(ennemy, "right");
    }
    const prevX = ennemy.position.x;
    const prevY = ennemy.position.y;
    if (ennemy.keys.ArrowRight && ennemy.position.x < ennemy.right - ennemy.size + 10) {
        ennemy.position.x += distance;
    } else if (ennemy.keys.ArrowRight) {
        direction(ennemy, randomDirection(ennemy, distance));
    }
    if (ennemy.keys.ArrowLeft && ennemy.position.x > -15) {
        ennemy.position.x -= distance;
    } else if (ennemy.keys.ArrowLeft) {
        direction(ennemy, randomDirection(ennemy, distance));
    }
    if (ennemy.position.x !== prevX && isBlocked(ennemy)) {
        ennemy.position.x = prevX;
        direction(ennemy, randomDirection(ennemy, distance));
    }
    if (ennemy.keys.ArrowUp && ennemy.position.y > -30) {
        ennemy.position.y -= distance;
    } else if (ennemy.keys.ArrowUp) {
        direction(ennemy, randomDirection(ennemy, distance));
    }
    if (ennemy.keys.ArrowDown && ennemy.position.y < ennemy.bottom - ennemy.size - 10) {
        ennemy.position.y += distance;
    } else if (ennemy.keys.ArrowDown) {
        direction(ennemy, randomDirection(ennemy, distance));
    }
    if (ennemy.position.y !== prevY && isBlocked(ennemy)) {
        ennemy.position.y = prevY;
        direction(ennemy, randomDirection(ennemy, distance));
    }
    ennemy.element.style.transform = `translate(${ennemy.position.x}px, ${ennemy.position.y}px)`;
}