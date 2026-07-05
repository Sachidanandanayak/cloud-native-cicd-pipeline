import asyncio
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from datetime import datetime
import random

router = APIRouter()

# Realistic mockup logs for the streaming engine
MOCK_LOGS = [
    "[INFO] api-service-v2: Listening on port 8080",
    "[INFO] payment-worker: Redis connection stable",
    "[WARN] auth-service: Rate limit threshold approaching for IP 192.168.1.5",
    "[ERROR] email-service: SMTP timeout connecting to provider",
    "[INFO] k8s-scheduler: Pod web-ui-7d9f8c6b-4q2p scheduled on node-4",
    "[INFO] db-sync: Backing up database to S3 bucket",
    "[DEBUG] user-service: Fetching permissions for user_id=402",
    "[INFO] ingress-nginx: Reloading configuration",
    "[WARN] node-exporter: High CPU wait time detected on worker-3",
    "[ERROR] checkout-service: Payment gateway rejected transaction id=9910"
]

def format_log(log: str) -> str:
    """Add colors and timestamps to make it look like a real terminal stream"""
    time_str = datetime.utcnow().strftime("%H:%M:%S")
    
    # ANSI color codes
    reset = "\x1b[0m"
    gray = "\x1b[90m"
    green = "\x1b[32m"
    yellow = "\x1b[33m"
    red = "\x1b[31m"
    
    if "[INFO]" in log:
        log = log.replace("[INFO]", f"{green}[INFO]{reset}")
    elif "[WARN]" in log:
        log = log.replace("[WARN]", f"{yellow}[WARN]{reset}")
    elif "[ERROR]" in log:
        log = log.replace("[ERROR]", f"{red}[ERROR]{reset}")
        
    return f"{gray}[{time_str}]{reset} {log}\r\n"

@router.websocket("/logs")
async def websocket_logs_endpoint(websocket: WebSocket):
    await websocket.accept()
    
    # Send the boot sequence
    await websocket.send_text("\x1b[1;36mDeployOps Real-Time Server\x1b[0m\r\n")
    await websocket.send_text("Establishing secure connection to backend container cluster...\r\n")
    await asyncio.sleep(0.5)
    await websocket.send_text("\x1b[32m[OK]\x1b[0m WebSocket Bi-directional stream established.\r\n")
    await websocket.send_text("\n\x1b[36mStreaming live backend logs...\x1b[0m\n\r\n")
    
    # Task to stream logs asynchronously
    async def log_streamer():
        try:
            while True:
                # Random delay between logs to simulate real traffic burstiness
                delay = random.uniform(0.5, 2.5)
                await asyncio.sleep(delay)
                log_line = format_log(random.choice(MOCK_LOGS))
                await websocket.send_text(log_line)
        except asyncio.CancelledError:
            pass

    # Start the background streamer
    stream_task = asyncio.create_task(log_streamer())
    
    try:
        while True:
            # Wait for data from the client (like typing in the terminal)
            data = await websocket.receive_text()
            
            # Simple echo logic: if they press enter, give a new line. Otherwise echo the char.
            if data == '\r':
                await websocket.send_text('\r\n\x1b[36muser@deployops:~$ \x1b[0m')
            elif data == '\x7f': # Backspace
                await websocket.send_text('\b \b')
            else:
                await websocket.send_text(data)
                
    except WebSocketDisconnect:
        # Client disconnected
        stream_task.cancel()
