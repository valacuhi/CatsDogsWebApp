import sys
import time
from game_logic import GameState
from agents import MinimaxAgent, MCTSAgent, LLMAgent
from app.main import GameSession, sessions, cleanup_sessions, NewGameRequest

def test_engine():
    print("Testing GameState 15x3 & localized win checks...")
    g1 = GameState(rows=15, cols=3, win_v=4, win_h=3, win_d=3)
    assert g1.rows == 15 and g1.cols == 3
    moves = g1.get_available_moves()
    assert len(moves) == 1 and moves[0] == (7, 1) # Center of 15x3
    
    # Test horizontal win with check_win_from vs check_win
    g1.make_move(5, 0, 1)
    g1.make_move(5, 1, 1)
    g1.make_move(5, 2, 1)
    assert g1.check_win_from(5, 2)[0] == 1
    assert g1.check_win(last_move=(5, 2))[0] == 1
    assert g1.check_win()[0] == 1

    # Test Bone Wall blocking horizontal win
    g_wall = GameState(rows=15, cols=3, win_v=4, win_h=3, win_d=3)
    g_wall.add_wall(5, 1, 5, 2)
    g_wall.make_move(5, 0, 1)
    g_wall.make_move(5, 1, 1)
    g_wall.make_move(5, 2, 1)
    assert g_wall.check_win_from(5, 2)[0] == 0
    assert g_wall.check_win()[0] == 0

    # Test cornered walls blocking diagonal win
    g_diag = GameState(rows=15, cols=3, win_v=4, win_h=3, win_d=3)
    g_diag.make_move(4, 0, 1)
    g_diag.make_move(5, 1, 1)
    g_diag.make_move(6, 2, 1)
    assert g_diag.check_win_from(6, 2)[0] == 1

    # 1 wall does NOT block diagonal
    g_diag.add_wall(4, 0, 5, 0)
    assert g_diag.check_win_from(6, 2)[0] == 1
    # 2nd wall touching same vertex BLOCKS diagonal
    g_diag.add_wall(4, 0, 4, 1)
    assert g_diag.check_win_from(6, 2)[0] == 0

    print("Testing Minimax Agent with Positional Evaluation...")
    g_active = GameState(rows=15, cols=3, win_v=4, win_h=3, win_d=3)
    g_active.make_move(7, 1, 1)
    mm = MinimaxAgent(depth=3)
    move = mm.get_move(g_active, 2)
    assert move is not None
    # Test that evaluate_board returns a bounded heuristic score
    h_score = mm.evaluate_board(g_active, 1, 2)
    assert -85.0 <= h_score <= 85.0

    print("Testing GameState 12x4...")
    g2 = GameState(rows=12, cols=4, win_v=4, win_h=4, win_d=4)
    assert g2.rows == 12 and g2.cols == 4
    
    print("Testing MCTS Agent...")
    mcts = MCTSAgent(simulations=50)
    move2 = mcts.get_move(g2, 2)
    assert move2 is not None

    print("Testing Session TTL cleanup...")
    sessions.clear()
    req = NewGameRequest()
    s1 = GameSession("test-1", req)
    s1.last_active = time.time() - 8000 # Expired
    s2 = GameSession("test-2", req)
    s2.last_active = time.time() # Active
    sessions["test-1"] = s1
    sessions["test-2"] = s2
    cleanup_sessions()
    assert "test-1" not in sessions
    assert "test-2" in sessions

    print("Testing LLMAgent wall awareness...")
    llm = LLMAgent(minimax_depth=3)
    g_walls = GameState(rows=15, cols=3, walls=[[5, 0, 5, 1]])
    walls_fmt = llm.format_walls(g_walls.walls)
    assert "Barrier between cell (5,0) and cell (5,1)" in walls_fmt

    print("Testing v1.4.2 Minimax speed & tactics...")
    gp = GameState(rows=12, cols=4, win_v=4, win_h=4, win_d=4)
    for r, c in [(2, 1), (3, 2), (4, 0), (5, 1), (5, 3), (6, 2), (6, 3)]:
        gp.board[r][c] = 1
    for r, c in [(3, 0), (3, 1), (4, 1), (4, 2), (4, 3), (5, 2), (6, 0), (7, 3)]:
        gp.board[r][c] = 2
    snapshot = [row[:] for row in gp.board]
    t0 = time.time()
    mv = MinimaxAgent(depth=5).get_move(gp, 2)
    elapsed = time.time() - t0
    assert mv is not None and gp.board == snapshot, "board must be restored"
    assert elapsed < 1.0, f"Minimax d=5 too slow: {elapsed:.2f}s"
    # Immediate win is taken; immediate loss is blocked
    gw = GameState(rows=15, cols=3)
    gw.board[7][0] = 1; gw.board[7][1] = 1
    gw.board[3][0] = 2; gw.board[0][2] = 2
    assert MinimaxAgent(depth=2).get_move(gw, 1) == (7, 2), "must take the win"
    assert MinimaxAgent(depth=2).get_move(gw, 2) == (7, 2), "must block the win"

    print("Testing v1.4.2 MCTS speed & tactics...")
    snapshot = [row[:] for row in gp.board]
    t0 = time.time()
    assert MCTSAgent(simulations=10000).get_move(gp, 2) is not None
    assert time.time() - t0 < 6.0, "MCTS 10000 sims too slow"
    assert gp.board == snapshot, "MCTS must restore the board"
    assert MCTSAgent(simulations=500).get_move(gw, 2) == (7, 2), "MCTS must block"

    print("Testing UpdateOpponentsRequest accepts 10000 sims...")
    NewGameRequest(player1_mcts_simulations=10000)

    print("✅ All v1.4.2 engine and API tests passed successfully!")

if __name__ == "__main__":
    test_engine()
