import sys
from game_logic import GameState
from agents import MinimaxAgent, MCTSAgent

def test_engine():
    print("Testing GameState 15x3...")
    g1 = GameState(rows=15, cols=3, win_v=4, win_h=3, win_d=3)
    assert g1.rows == 15 and g1.cols == 3
    moves = g1.get_available_moves()
    assert len(moves) == 1 and moves[0] == (7, 1) # Center of 15x3
    
    print("Testing Minimax Agent...")
    mm = MinimaxAgent(depth=3)
    move = mm.get_move(g1, 1)
    assert move == (7, 1)

    print("Testing GameState 12x4...")
    g2 = GameState(rows=12, cols=4, win_v=4, win_h=4, win_d=4)
    assert g2.rows == 12 and g2.cols == 4
    
    print("Testing MCTS Agent...")
    mcts = MCTSAgent(simulations=100)
    move2 = mcts.get_move(g2, 2)
    assert move2 is not None

    print("✅ All engine tests passed successfully!")

if __name__ == "__main__":
    test_engine()
