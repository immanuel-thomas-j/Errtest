package main

import "errors"

type Ledger struct {
	ID      string
	Balance float64
}

type Snapshot struct {
	Balance float64
}

func SyncLedger(ledger *Ledger) (*Snapshot, error) {
	if ledger == nil {
		return nil, errors.New("Invalid payload: ledger is required")
	}
	balance := ledger.Balance * 0.98
	return &Snapshot{Balance: balance}, nil
}
